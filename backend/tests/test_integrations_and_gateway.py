import importlib.util
import sys
from pathlib import Path
from unittest.mock import MagicMock, patch

import pytest

BACKEND_ROOT = Path(__file__).resolve().parents[1]


def load_module(name, file_path):
    module_dir = str(Path(file_path).parent)
    if module_dir not in sys.path:
        sys.path.insert(0, module_dir)
    spec = importlib.util.spec_from_file_location(name, str(file_path))
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


# ------------------------------------------------------------
# MODULE 1: Recovery Assistant + OpenAI / Gemini / Redaction
# ------------------------------------------------------------

def test_module1_redacts_sensitive_inputs():
    gs = load_module("m1_gemini_service", BACKEND_ROOT / "modules" / "module1_recovery" / "backend" / "gemini_service.py")
    raw = "My email is user@example.com, CNIC 36302-1234567-1, OTP 984321 and password mySecret123"
    redacted = gs.sanitize_for_provider(raw)
    assert "user@example.com" not in redacted
    assert "36302-1234567-1" not in redacted
    assert "984321" not in redacted
    assert "mySecret123" not in redacted
    assert "[REDACTED" in redacted


def test_module1_openai_preferred_then_gemini_then_local(monkeypatch):
    gs = load_module("m1_gemini_service_2", BACKEND_ROOT / "modules" / "module1_recovery" / "backend" / "gemini_service.py")

    # 1. OpenAI succeeds -> preferred
    fake_openai = MagicMock()
    fake_choice = MagicMock()
    fake_choice.message.content = "Use official Gmail recovery steps."
    fake_openai.chat.completions.create.return_value = MagicMock(choices=[fake_choice])

    monkeypatch.setattr(gs, "OPENAI_ENABLED", True)
    monkeypatch.setattr(gs, "openai_client", fake_openai)
    monkeypatch.setattr(gs, "client", MagicMock())
    monkeypatch.setattr(gs, "PREFERRED_PROVIDER", "openai")

    res = gs.get_gemini_response("Lost access to Gmail", {"risk": "MEDIUM"})
    assert res["success"] is True
    assert res["provider"] == "openai"
    assert res["fallback_used"] is False

    # 2. OpenAI times out / fails -> falls back to Gemini
    fake_openai.chat.completions.create.side_effect = TimeoutError("OpenAI timeout")
    fake_gemini = MagicMock()
    fake_gemini.models.generate_content.return_value = MagicMock(text="Gemini recovery advice.")
    monkeypatch.setattr(gs, "client", fake_gemini)

    res2 = gs.get_gemini_response("Lost access to Gmail", {"risk": "MEDIUM"})
    assert res2["success"] is True
    assert res2["provider"] == "gemini"
    assert res2["fallback_used"] is True

    # 3. Both OpenAI & Gemini unavailable -> local fallback
    monkeypatch.setattr(gs, "openai_client", None)
    monkeypatch.setattr(gs, "client", None)
    res3 = gs.get_gemini_response("Lost access to Gmail", {"risk": "MEDIUM"})
    assert res3["success"] is False
    assert res3["provider"] == "local_rule_based"
    assert res3["fallback_used"] is True


def test_module1_api_endpoint_and_validation(monkeypatch):
    m1_dir = str(BACKEND_ROOT / "modules" / "module1_recovery" / "backend")
    if m1_dir not in sys.path:
        sys.path.insert(0, m1_dir)
    m1_app = load_module("m1_app", BACKEND_ROOT / "modules" / "module1_recovery" / "backend" / "app.py")

    monkeypatch.setattr(
        m1_app,
        "get_gemini_response",
        lambda **kwargs: {"success": False, "provider": "local_rule_based", "fallback_used": True},
    )

    client = m1_app.app.test_client()
    bad = client.post("/api/recovery", json={"platform": "", "issue": ""})
    assert bad.status_code == 400

    ok = client.post("/api/recovery", json={"platform": "gmail", "issue": "Forgot password"})
    assert ok.status_code == 200
    assert ok.json["success"] is True
    assert ok.json["response_mode"] == "rule_based_fallback"
    assert ok.json["provider"] == "local_rule_based"
    assert ok.json["fallback_used"] is True


# ------------------------------------------------------------
# MODULE 2: Link Checker + Google Safe Browsing
# ------------------------------------------------------------

def test_module2_safe_browsing_known_threat_no_match_and_unavailable(monkeypatch):
    ue = load_module("m2_url_engine", BACKEND_ROOT / "modules" / "module2_link" / "backend" / "url_engine.py")

    # 1. Missing API key -> unavailable, local score preserved
    monkeypatch.delenv("GOOGLE_SAFE_BROWSING_API_KEY", raising=False)
    res_plain = ue.analyze_url("example.com")
    assert res_plain["normalized_url"] == "https://example.com"
    assert res_plain["risk_level"] == "LOW"
    assert res_plain["safe_browsing"]["status"] == "unavailable"
    assert res_plain["safe_browsing"]["coverage"] == "limited_local_only"

    # 2. Known threat match -> elevates to HIGH while retaining local findings
    monkeypatch.setenv("GOOGLE_SAFE_BROWSING_API_KEY", "test-placeholder-key")
    threat_resp = MagicMock(status_code=200)
    threat_resp.json.return_value = {
        "matches": [{"threatType": "SOCIAL_ENGINEERING", "threat": {"url": "https://example.com"}}]
    }
    threat_resp.raise_for_status = lambda: None
    with patch.object(ue.requests, "post", return_value=threat_resp):
        res_threat = ue.analyze_url("https://example.com")
        assert res_threat["risk_level"] == "HIGH"
        assert res_threat["risk_score"] >= 90
        assert res_threat["safe_browsing"]["status"] == "known_threat"
        assert any("Google Safe Browsing" in f for f in res_threat["findings"])

    # 3. No known match on risky HTTP link -> does NOT lower local HIGH/MEDIUM risk
    clean_resp = MagicMock(status_code=200)
    clean_resp.json.return_value = {}
    clean_resp.raise_for_status = lambda: None
    with patch.object(ue.requests, "post", return_value=clean_resp):
        res_risky = ue.analyze_url("http://bit.ly/verify-bank-login")
        assert res_risky["safe_browsing"]["status"] == "no_known_match"
        assert res_risky["risk_level"] == "HIGH"
        assert res_risky["risk_score"] >= 60

    # 4. Quota 429 -> unavailable, local risk preserved
    quota_resp = MagicMock(status_code=429)
    with patch.object(ue.requests, "post", return_value=quota_resp):
        res_quota = ue.analyze_url("http://bit.ly/verify-bank-login")
        assert res_quota["safe_browsing"]["status"] == "unavailable"
        assert res_quota["risk_level"] == "HIGH"


# ------------------------------------------------------------
# MODULE 3: Financial SMS Analyzer + Institutions
# ------------------------------------------------------------

def test_module3_institutions_and_analysis():
    m3_app = load_module("m3_app", BACKEND_ROOT / "modules" / "module3_financial" / "backend" / "app.py")
    client = m3_app.app.test_client()

    inst_res = client.get("/api/institutions")
    assert inst_res.status_code == 200
    assert len(inst_res.json["institutions"]) == 44

    # Abbreviation & Other support (Module 3 internal route is /api/analyze; Gateway maps /api/financial -> /api/analyze)
    hbl_res = client.post("/api/analyze", json={
        "institution": "HBL",
        "sender": "Unknown",
        "message": "Share OTP immediately to verify"
    })
    assert hbl_res.status_code == 200
    assert hbl_res.json["institution"] == "Habib Bank Limited (HBL)"
    assert hbl_res.json["risk_level"] in ("HIGH", "CRITICAL")

    other_res = client.post("/api/analyze", json={
        "institution": "Other",
        "sender": "Unknown",
        "message": "Normal notification"
    })
    assert other_res.status_code == 200
    assert other_res.json["status"] == "success"


# ------------------------------------------------------------
# MODULE 4 & GATEWAY: Safety Categories & CORS
# ------------------------------------------------------------

def test_module4_categories_and_validation():
    m4 = load_module("m4_safety_api", BACKEND_ROOT / "modules" / "module4_safety" / "safety_api.py")
    client = m4.app.test_client()

    bad = client.post("/api/assist", json={"problem": ""})
    assert bad.status_code == 400

    cat_res = client.post("/api/assist", json={
        "category": "harassment_women_safety",
        "problem": "Someone is harassing me online"
    })
    assert cat_res.status_code == 200
    assert cat_res.json["category"] == "harassment_women_safety"
    assert len(cat_res.json["official_resources"]) >= 1


def test_gateway_cors_headers():
    gw = load_module("dst_gateway", BACKEND_ROOT / "gateway.py")
    client = gw.app.test_client()

    res = client.get("/api/health", headers={"Origin": "http://127.0.0.1:8000"})
    assert res.headers.get("Access-Control-Allow-Origin") == "http://127.0.0.1:8000"

    res_vercel = client.get("/api/health", headers={"Origin": "https://dst-vercel-deploy.vercel.app"})
    assert res_vercel.headers.get("Access-Control-Allow-Origin") == "https://dst-vercel-deploy.vercel.app"
