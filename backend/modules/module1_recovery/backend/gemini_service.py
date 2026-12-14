import os
import re
from pathlib import Path
from dotenv import load_dotenv
from google import genai
from google.genai import types

try:
    from openai import OpenAI
except ImportError:
    OpenAI = None

# =========================================================
# 1. CONFIGURATION
# =========================================================

ENV_FILE = Path(__file__).resolve().parent / ".env"
ROOT_ENV_FILE = Path(__file__).resolve().parents[3] / ".env"
load_dotenv(ROOT_ENV_FILE)
load_dotenv(ENV_FILE, override=False)

API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-3.8-flash").strip() or "gemini-3.8-flash"
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "").strip()
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini").strip() or "gpt-4o-mini"
OPENAI_ENABLED = os.getenv("OPENAI_ENABLED", "true").strip().lower() not in ("false", "0", "no")
PREFERRED_PROVIDER = os.getenv("AI_PROVIDER", "openai").strip().lower()

client = genai.Client(api_key=API_KEY, http_options={"timeout": 10000}) if API_KEY else None
openai_client = (
    OpenAI(api_key=OPENAI_API_KEY, timeout=10.0, max_retries=1)
    if (OPENAI_ENABLED and OPENAI_API_KEY and OpenAI)
    else None
)


def sanitize_for_provider(text):
    """Minimize and redact sensitive tokens (OTPs, PINs, CNICs, phone/card digits, emails) before external AI calls."""
    if not text:
        return ""
    cleaned = str(text)
    cleaned = re.sub(r"(?i)\b(password|passwd|pwd|otp|pin|mpin|cvv|cnic|token|secret)\s*[:=]?\s*\S+", r"\1: [REDACTED]", cleaned)
    cleaned = re.sub(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b", "[REDACTED_EMAIL]", cleaned)
    cleaned = re.sub(r"\b\d{5}-\d{7}-\d\b", "[REDACTED_CNIC]", cleaned)
    cleaned = re.sub(r"\b\d{4,}\b", "[REDACTED_DIGITS]", cleaned)
    return cleaned[:1500]


# =========================================================
# 2. GEMINI AI RESPONSE
# =========================================================

def _build_prompt(user_message, recovery_data=None):
    return f"""
You are CyberShield AI, a defensive cybersecurity assistant
designed to provide safe and educational guidance in Pakistan.

USER QUESTION:
{user_message}

EXISTING SECURITY ANALYSIS:
{recovery_data}

IMPORTANT INSTRUCTIONS:

1. Explain the provided analysis in simple language.
2. Give practical defensive cybersecurity guidance.
3. Respect the incident category, risk and priority
   provided by the Python and C++ engines.
4. Do not invent or change the existing risk classification.
5. Do not claim that an account or transaction has been recovered.
6. Never invent official contact details or recovery links.
7. Never ask for passwords, OTPs, PINs or API keys.
8. Do not request sensitive personal information.
9. If information is uncertain, clearly mention it.
10. Use the provided official resources where relevant.
11. Keep the response organized and concise.
12. If the incident is classified as general, do not
    automatically describe it as a hacked account.
13. If financial fraud is involved, advise contacting
    the relevant bank or wallet provider through official channels.

RESPONSE FORMAT:

Incident Summary:
Explain the user's reported problem.

Risk and Priority:
Explain the existing classification.

Recommended Actions:
Give practical steps based on the supplied analysis.

Official Resources:
Mention relevant resources from the supplied analysis.

Disclaimer:
Clarify that CyberShield AI provides guidance only.

Provide the response in simple language.
"""


def _call_gemini(prompt):
    if not client:
        return {
            "success": False,
            "provider": "gemini",
            "status": "not_configured",
            "message": "Gemini API key is not configured."
        }
    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt,
            config=types.GenerateContentConfig(
                max_output_tokens=500,
                temperature=0.3
            )
        )
        response_text = getattr(response, "text", None)
        if not isinstance(response_text, str) or not response_text.strip():
            return {
                "success": False,
                "provider": "gemini",
                "status": "malformed_response",
                "message": "Gemini returned an empty or malformed response."
            }
        return {
            "success": True,
            "provider": "gemini",
            "model": MODEL_NAME,
            "engine": "Gemini AI",
            "response": response_text.strip()
        }
    except Exception as error:
        return {
            "success": False,
            "provider": "gemini",
            "status": "provider_error",
            "message": "Gemini service is temporarily unavailable.",
            "error_type": type(error).__name__
        }


def _call_openai(prompt):
    if not OPENAI_ENABLED:
        return {
            "success": False,
            "provider": "openai",
            "status": "disabled",
            "message": "OpenAI provider is disabled."
        }
    if not openai_client:
        return {
            "success": False,
            "provider": "openai",
            "status": "not_configured",
            "message": "OpenAI API key is not configured."
        }
    try:
        completion = openai_client.chat.completions.create(
            model=OPENAI_MODEL,
            messages=[
                {"role": "system", "content": "You are CyberShield AI, a defensive cybersecurity assistant."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.3,
            max_tokens=500
        )
        choices = getattr(completion, "choices", None)
        if not isinstance(choices, list) or not choices:
            return {
                "success": False,
                "provider": "openai",
                "status": "malformed_response",
                "message": "OpenAI returned an empty or malformed response."
            }
        message_obj = getattr(choices[0], "message", None)
        response_text = getattr(message_obj, "content", None)
        if not isinstance(response_text, str) or not response_text.strip():
            return {
                "success": False,
                "provider": "openai",
                "status": "malformed_response",
                "message": "OpenAI returned an empty or malformed response."
            }
        return {
            "success": True,
            "provider": "openai",
            "model": OPENAI_MODEL,
            "engine": f"OpenAI ({OPENAI_MODEL})",
            "response": response_text.strip()
        }
    except Exception as error:
        return {
            "success": False,
            "provider": "openai",
            "status": "provider_error",
            "message": "OpenAI service is temporarily unavailable.",
            "error_type": type(error).__name__
        }


def get_gemini_response(user_message, recovery_data=None):
    sanitized_question = sanitize_for_provider(user_message)
    prompt = _build_prompt(sanitized_question, recovery_data)

    if PREFERRED_PROVIDER == "gemini":
        providers = (_call_gemini, _call_openai)
    else:
        providers = (_call_openai, _call_gemini)

    attempts = []
    for provider in providers:
        result = provider(prompt)
        attempts.append({
            "provider": result.get("provider"),
            "status": result.get("status", "ok" if result.get("success") else "error"),
            "error_type": result.get("error_type")
        })
        if result.get("success"):
            result["attempts"] = attempts
            result["fallback_used"] = len(attempts) > 1
            return result

    return {
        "success": False,
        "provider": "local_rule_based",
        "fallback_used": True,
        "attempts": attempts,
        "message": "External AI providers are unavailable or unconfigured."
    }