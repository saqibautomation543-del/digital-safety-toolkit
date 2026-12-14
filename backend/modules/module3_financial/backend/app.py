import json
import os
import subprocess
from flask import Flask, request, jsonify

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODULE_DIR = os.path.dirname(BASE_DIR)
BACKEND_ROOT = os.path.dirname(os.path.dirname(MODULE_DIR))

DATABASE_PATH = os.path.join(
    BACKEND_ROOT, "shared_database", "financial_database.json"
)

DEFAULT_BIN = "scam_analyzer.exe" if os.name == "nt" else "scam_analyzer"
ENGINE_PATH = os.getenv("SCAM_ANALYZER_BIN") or os.path.join(
    MODULE_DIR, "cpp_engine", DEFAULT_BIN
)


def _fallback_python_financial_analysis(sender, message, official_senders):
    normalized_sender = sender.strip().lower()
    official_set = {str(s).strip().lower() for s in official_senders if str(s).strip()}
    sender_matched = normalized_sender in official_set
    sender_status = "MATCHED" if sender_matched else "UNVERIFIED"

    msg_lower = message.lower()
    score = 0 if sender_matched else 10

    sensitive_requests = (
        "share otp", "send otp", "provide otp", "tell otp",
        "share pin", "send pin", "share password", "send password",
        "enter your pin", "enter your password"
    )
    if any(term in msg_lower for term in sensitive_requests):
        score += 40

    urgent_words = (
        "urgent", "immediately", "account blocked", "account suspended",
        "account suspension", "final warning", "within 24 hours", "verify now"
    )
    if any(term in msg_lower for term in urgent_words):
        score += 15

    payment_words = (
        "send money", "transfer money", "pay immediately",
        "payment required", "send payment", "account verification fee"
    )
    if any(term in msg_lower for term in payment_words):
        score += 25

    link_words = ("http://", "https://", "www.")
    if any(term in msg_lower for term in link_words):
        score += 15

    score = min(100, score)

    if score >= 70:
        risk_level = "CRITICAL"
        recommendation = (
            "Do not respond or share sensitive information. "
            "Contact your institution through its official channel."
        )
    elif score >= 40:
        risk_level = "HIGH"
        recommendation = (
            "Treat this message with caution. Verify it independently "
            "through the institution's official contact details."
        )
    elif score >= 20:
        risk_level = "MEDIUM"
        recommendation = "Check the message carefully before taking any action."
    else:
        risk_level = "LOW"
        recommendation = (
            "No major suspicious pattern was detected. "
            "Still verify important requests independently."
        )

    return sender_status, risk_level, score, recommendation
def load_database():
    with open(DATABASE_PATH, "r", encoding="utf-8") as file:
        return json.load(file)


def find_institution(name, records):
    query = name.strip().lower()
    if not query:
        return None

    # 1. Exact match
    for item in records:
        if item.get("name", "").strip().lower() == query:
            return item

    # 2. Abbreviation in parentheses e.g. "(hbl)" or sender ID match
    for item in records:
        item_name = item.get("name", "").strip().lower()
        sender_ids = [str(s).strip().lower() for s in item.get("sms_sender_ids", [])]
        if f"({query})" in item_name or query in sender_ids:
            return item

    # 3. Partial match in institution name
    for item in records:
        if query in item.get("name", "").strip().lower():
            return item

    # 4. Graceful support for "Other" option in frontend dropdown
    if query == "other":
        return {
            "name": "Other / Unlisted Institution",
            "sms_sender_ids": [],
            "sms_sender_numbers": []
        }

    return None


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "success",
        "module": "Financial SMS Analyzer"
    })


@app.route("/api/institutions", methods=["GET"])
def institutions():
    try:
        database = load_database()
        records = database.get("institutions", [])

        return jsonify({
            "status": "success",
            "total": len(records),
            "institutions": records
        })

    except Exception as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 500


@app.route("/api/analyze", methods=["POST"])
def analyze_sms():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Valid JSON input required"
        }), 400

    institution_name = str(data.get("institution", "")).strip()
    sender = str(data.get("sender", "")).strip()
    message = str(data.get("message", "")).strip()

    if not institution_name or not sender or not message:
        return jsonify({
            "status": "error",
            "message": "Institution, sender and message are required"
        }), 400

    try:
        database = load_database()
        records = database.get("institutions", [])

        institution = find_institution(institution_name, records)

        if institution is None:
            return jsonify({
                "status": "error",
                "message": "Institution not found"
            }), 404

        official_senders = []
        official_senders.extend(institution.get("sms_sender_ids", []))
        official_senders.extend(institution.get("sms_sender_numbers", []))

        sender = sender.replace("\r", " ").replace("\n", " ")
        message = message.replace("\r", " ").replace("\n", " ")

        engine_input = (
            sender + "\n" +
            message + "\n" +
            str(len(official_senders)) + "\n" +
            "".join(item + "\n" for item in official_senders)
        )

        output = None
        if os.path.isfile(ENGINE_PATH):
            try:
                result = subprocess.run(
                    [ENGINE_PATH],
                    input=engine_input,
                    capture_output=True,
                    text=True,
                    encoding="utf-8",
                    timeout=10
                )
                if result.returncode == 0 and result.stdout.strip():
                    lines = result.stdout.strip().split("\n")
                    if len(lines) >= 4:
                        output = (lines[0], lines[1], int(lines[2]), lines[3])
            except (subprocess.TimeoutExpired, ValueError, OSError):
                output = None

        if output is None:
            output = _fallback_python_financial_analysis(
                sender, message, official_senders
            )

        return jsonify({
            "status": "success",
            "institution": institution["name"],
            "sender_status": output[0],
            "risk_level": output[1],
            "risk_score": int(output[2]),
            "recommendation": output[3],
            "database_sender_references": len(official_senders),
            "warning": "A sender match does not guarantee message authenticity."
        })

    except subprocess.TimeoutExpired:
        return jsonify({
            "status": "error",
            "message": "C++ engine timed out"
        }), 500

    except Exception as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5003,
        debug=False
    )
