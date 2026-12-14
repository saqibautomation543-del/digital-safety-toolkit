from flask import Flask, request, jsonify
from recovery_engine import analyze_recovery
from gemini_service import get_gemini_response
import subprocess
import os
import json

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CPP_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "cpp_engine"))
DEFAULT_BIN = "cybershield.exe" if os.name == "nt" else "cybershield"
CPP_ENGINE = os.getenv("CYBERSHIELD_BIN") or os.path.join(CPP_DIR, DEFAULT_BIN)


@app.route("/")
def home():
    return jsonify({
        "project": "CyberShield AI",
        "module": "AI Cyber Recovery Assistant",
        "status": "Backend is running",
        "api": "/api/recovery"
    })


def run_cpp_engine(platform, issue):
    try:
        if not os.path.isfile(CPP_ENGINE):
            return {
                "success": False,
                "message": "C++ executable not found"
            }

        result = subprocess.run(
            [CPP_ENGINE, platform, issue],
            capture_output=True,
            text=True,
            timeout=10,
            cwd=CPP_DIR
        )

        if result.returncode != 0:
            return {
                "success": False,
                "message": "C++ engine execution failed"
            }

        return json.loads(result.stdout)

    except subprocess.TimeoutExpired:
        return {
            "success": False,
            "message": "C++ engine timed out"
        }

    except json.JSONDecodeError:
        return {
            "success": False,
            "message": "Invalid JSON returned by C++ engine"
        }

    except Exception as error:
        return {
            "success": False,
            "message": "C++ engine error",
            "error_type": type(error).__name__
        }


def compact_python_result(result):

    if not result.get("success"):
        return result

    fields = [
        "success",
        "project",
        "module",
        "selected_category",
        "incident_category",
        "incident",
        "issue",
        "risk",
        "priority",
        "recovery_steps",
        "account_resources",
        "financial_support",
        "emergency_contacts",
        "cybercrime_reporting",
        "general_security_advice",
        "risk_note",
        "disclaimer"
    ]

    return {
        key: result[key]
        for key in fields
        if key in result
    }


@app.route("/api/recovery", methods=["POST"])
def recovery():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "message": "A valid JSON request is required"
        }), 400

    platform = str(data.get("platform", "")).strip().lower()
    issue = str(data.get("issue", "")).strip()

    if not platform or not issue:
        return jsonify({
            "success": False,
            "message": "Platform and issue are required"
        }), 400

    if len(platform) > 50 or len(issue) > 2000:
        return jsonify({
            "success": False,
            "message": "Input exceeds the allowed length"
        }), 400

    # 1. Main Python analysis
    python_result = analyze_recovery(platform, issue)

    if not python_result.get("success"):
        return jsonify(python_result), 400

    compact_result = compact_python_result(python_result)

    # 2. Independent C++ analysis
    cpp_result = run_cpp_engine(platform, issue)

    # 3. Gemini explanation
    gemini_result = get_gemini_response(
        user_message=issue,
        recovery_data={
            "python_analysis": compact_result,
            "cpp_analysis": cpp_result
        }
    )

    # 4. Final response and automatic fallback
    if (
        gemini_result.get("success")
        and gemini_result.get("response")
    ):

        final_response = gemini_result["response"]
        provider_name = str(gemini_result.get("provider", "")).lower()
        response_mode = "openai_ai" if provider_name == "openai" else "gemini_ai"
        fallback_used = bool(gemini_result.get("fallback_used", False))

    else:

        steps = compact_result.get("recovery_steps", [])

        final_response = (
            "External AI guidance is currently unavailable; using CyberShield AI local rule-based recovery guidance.\n\n"
            + "\n".join(
                f"{index}. {step}"
                for index, step in enumerate(steps, start=1)
            )
            + "\n\nPlease use the official resources provided below."
        )

        response_mode = "rule_based_fallback"
        provider_name = "local_rule_based"
        fallback_used = True

    # 5. Final structured API response
    return jsonify({
        "success": True,
        "project": "CyberShield AI",
        "module": "AI Cyber Recovery Assistant",

        "response_mode": response_mode,
        "provider": provider_name,
        "fallback_used": fallback_used,
        "final_response": final_response,

        # Python remains the authoritative risk assessment
        "python_analysis": compact_result,

        # C++ provides independent analysis
        "cpp_analysis": cpp_result,

        "gemini_analysis": gemini_result,

        "final_risk": compact_result.get("risk"),
        "final_priority": compact_result.get("priority"),

        "official_resources": {
            "account": compact_result.get("account_resources"),
            "financial": compact_result.get("financial_support"),
            "emergency_contacts": compact_result.get("emergency_contacts"),
            "cybercrime_reporting": compact_result.get(
                "cybercrime_reporting"
            )
        },

        "disclaimer": compact_result.get("disclaimer")
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5001, debug=False)
