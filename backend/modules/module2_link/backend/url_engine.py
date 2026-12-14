"""
Digital Safety Toolkit and Assitant
Product: CyberShield AI
Module 2: Link & Website Scam Analyzer

Python-C++ integration engine.
Runs URL analysis locally without external APIs.
"""

import json
import os
import subprocess
from pathlib import Path

import requests
from dotenv import load_dotenv

# Resolve project directories automatically
BACKEND_DIR = Path(__file__).resolve().parent
MODULE_DIR = BACKEND_DIR.parent
CPP_DIR = MODULE_DIR / "cpp_engine"
ROOT_ENV_FILE = BACKEND_DIR.parents[2] / ".env"

load_dotenv(ROOT_ENV_FILE)
load_dotenv(BACKEND_DIR / ".env", override=True)

DEFAULT_BIN = "url_analyzer.exe" if os.name == "nt" else "url_analyzer"
EXECUTABLE = Path(os.getenv("URL_ANALYZER_BIN") or (CPP_DIR / DEFAULT_BIN))
SAFE_BROWSING_URL = "https://safebrowsing.googleapis.com/v4/threatMatches:find"


def normalize_url_input(url):
    raw = str(url or "").strip()
    if not raw:
        return ""
    if "://" not in raw and not any(ch in raw for ch in (" ", "\t", "\r", "\n")) and "." in raw:
        return f"https://{raw}"
    return raw


def _check_google_safe_browsing(url):
    api_key = os.getenv("GOOGLE_SAFE_BROWSING_API_KEY", "").strip()
    if not api_key:
        return {
            "checked": False,
            "status": "unavailable",
            "reason": "API key not configured",
            "coverage": "limited_local_only",
            "data_sent": "None (lookup skipped)",
            "matches": []
        }

    payload = {
        "client": {
            "clientId": "digital-safety-toolkit",
            "clientVersion": "1.0.0"
        },
        "threatInfo": {
            "threatTypes": [
                "MALWARE",
                "SOCIAL_ENGINEERING",
                "UNWANTED_SOFTWARE",
                "POTENTIALLY_HARMFUL_APPLICATION"
            ],
            "platformTypes": ["ANY_PLATFORM"],
            "threatEntryTypes": ["URL"],
            "threatEntries": [{"url": url}]
        }
    }

    try:
        resp = requests.post(
            f"{SAFE_BROWSING_URL}?key={api_key}",
            json=payload,
            timeout=5
        )
        if resp.status_code == 429:
            return {
                "checked": False,
                "status": "unavailable",
                "reason": "Provider quota exceeded",
                "coverage": "limited_local_only",
                "data_sent": "Submitted URL only",
                "matches": []
            }
        resp.raise_for_status()
        data = resp.json()
        matches = data.get("matches", [])
        if matches:
            return {
                "checked": True,
                "status": "known_threat",
                "coverage": "local_and_safe_browsing",
                "data_sent": "Submitted URL only",
                "matches": matches
            }
        return {
            "checked": True,
            "status": "no_known_match",
            "coverage": "local_and_safe_browsing",
            "data_sent": "Submitted URL only",
            "matches": []
        }
    except Exception as error:
        return {
            "checked": False,
            "status": "unavailable",
            "reason": type(error).__name__,
            "coverage": "limited_local_only",
            "data_sent": "Submitted URL only",
            "matches": []
        }


def _fallback_python_url_analysis(url):
    import re
    from urllib.parse import urlparse

    raw = url.strip()
    parsed = urlparse(raw)
    scheme = (parsed.scheme or "").lower()
    host = (parsed.hostname or "").lower()
    is_valid = (
        bool(raw)
        and len(raw) <= 2048
        and not any(ch in raw for ch in (" ", "\t", "\r", "\n"))
        and scheme in ("http", "https")
        and bool(host)
        and ("." in host or host == "localhost")
        and not host.startswith(".")
        and not host.endswith(".")
    )

    if not is_valid:
        return {
            "url": raw,
            "domain": host,
            "protocol": scheme,
            "valid": False,
            "https": False,
            "ip_address": False,
            "suspicious_keywords": False,
            "risk_score": 0,
            "risk_level": "INVALID",
            "findings": ["Invalid or malformed HTTP/HTTPS URL."],
            "recommendation": "Enter a valid complete HTTP or HTTPS website URL.",
            "engine": "python_fallback"
        }

    is_ip = bool(re.fullmatch(r"(?:\d{1,3}\.){3}\d{1,3}", host)) and all(
        0 <= int(part) <= 255 for part in host.split(".")
    )
    uses_https = scheme == "https"
    score = 0
    findings = []

    if not uses_https:
        score += 25
        findings.append("Connection does not use HTTPS encryption.")

    if is_ip:
        score += 30
        findings.append("URL uses a raw IP address instead of a domain name.")

    shorteners = {"bit.ly", "tinyurl.com", "t.co", "goo.gl", "is.gd", "rb.gy", "cutt.ly"}
    if host in shorteners:
        score += 25
        findings.append("URL uses a link shortener that hides the final destination.")

    suspicious_tlds = (".tk", ".ml", ".ga", ".cf", ".gq", ".xyz", ".top", ".buzz", ".click")
    if any(host.endswith(tld) for tld in suspicious_tlds):
        score += 25
        findings.append("Domain uses a high-risk or frequently abused top-level domain.")

    suspicious_keywords = ("login", "verify", "secure", "update", "bank", "jazzcash", "easypaisa", "prize", "free", "claim")
    matched = [kw for kw in suspicious_keywords if kw in raw.lower()]
    has_suspicious_keywords = bool(matched and host not in ("example.com", "google.com", "facebook.com"))
    if has_suspicious_keywords:
        score += min(30, 10 * len(matched))
        findings.append(f"Suspicious keywords detected in URL: {', '.join(matched)}.")

    score = min(100, score)
    if score >= 60:
        risk_level = "HIGH"
        recommendation = "Avoid opening or entering credentials on this website."
    elif score >= 25:
        risk_level = "MEDIUM"
        recommendation = "Verify the domain carefully before trusting or interacting with this link."
    else:
        risk_level = "LOW"
        recommendation = "No major local warning signs detected, but always stay cautious."

    if not findings:
        findings.append("URL uses HTTPS and shows no obvious local risk indicators.")

    return {
        "url": raw,
        "domain": host,
        "protocol": scheme,
        "valid": True,
        "https": uses_https,
        "ip_address": is_ip,
        "suspicious_keywords": has_suspicious_keywords,
        "risk_score": score,
        "risk_level": risk_level,
        "findings": findings,
        "recommendation": recommendation,
        "engine": "python_fallback"
    }


def analyze_url(url):
    """
    Sends a URL to the C++ engine (with Python fallback if C++ binary/DLLs
    are unavailable) and enriches with Google Safe Browsing when configured.
    """

    if not isinstance(url, str) or not url.strip():
        raise ValueError("A valid URL is required.")

    submitted_url = url.strip()
    normalized_url = normalize_url_input(submitted_url)
    result = None

    if EXECUTABLE.exists():
        try:
            process = subprocess.run(
                [str(EXECUTABLE), normalized_url],
                capture_output=True,
                text=True,
                encoding="utf-8",
                timeout=10,
                check=False
            )
            if process.returncode == 0 and process.stdout.strip():
                parsed = json.loads(process.stdout.strip())
                if isinstance(parsed, dict):
                    result = parsed
                    result.setdefault("engine", "cpp_engine")
        except (subprocess.TimeoutExpired, json.JSONDecodeError, OSError):
            result = None

    if result is None:
        result = _fallback_python_url_analysis(normalized_url)

    result["submitted_url"] = submitted_url
    result["normalized_url"] = normalized_url

    sb_result = _check_google_safe_browsing(normalized_url)
    result["safe_browsing"] = sb_result

    if sb_result.get("status") == "known_threat" and sb_result.get("matches"):
        result["risk_level"] = "HIGH"
        if isinstance(result.get("risk_score"), (int, float)):
            result["risk_score"] = max(result["risk_score"], 90)
        threat_types = [
            m.get("threatType", "THREAT")
            for m in sb_result["matches"]
        ]
        note = f"Flagged by Google Safe Browsing: {', '.join(threat_types)}"
        for key in ("findings", "reasons", "warnings", "flags"):
            if isinstance(result.get(key), list):
                result[key].append(note)
                break
        result["recommendation"] = (
            "Known threat reported by Google Safe Browsing. Do NOT open this link or enter any personal or financial details."
        )

    return result