import json
import os
import subprocess
from pathlib import Path

from flask import Flask, request, jsonify

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent

DATABASE_FILE = BASE_DIR / "assistance_database.json"
RESOURCES_FILE = BASE_DIR / "official_resources.json"

MAIN_CPP = BASE_DIR / "main.cpp"
ENGINE_CPP = BASE_DIR / "assistance_engine.cpp"

DEFAULT_BIN = "assistance_engine.exe" if os.name == "nt" else "assistance_engine"
ENGINE_EXE = Path(os.getenv("ASSISTANCE_ENGINE_BIN") or (BASE_DIR / DEFAULT_BIN))


# -----------------------------
# Load JSON files
# -----------------------------

def load_json(file_path):
    try:
        with open(file_path, "r", encoding="utf-8") as file:
            return json.load(file)

    except (FileNotFoundError, json.JSONDecodeError) as error:
        raise RuntimeError(
            f"Unable to load {file_path.name}: {error}"
        )


# -----------------------------
# Compile C++ engine
# -----------------------------

def compile_cpp():
    if not MAIN_CPP.exists() or not ENGINE_CPP.exists():
        raise RuntimeError("C++ source files are missing.")

    command = [
        "g++",
        "-std=c++17",
        "-O2",
        *(["-static"] if os.name == "nt" else []),
        str(MAIN_CPP),
        str(ENGINE_CPP),
        "-o",
        str(ENGINE_EXE)
    ]

    try:
        result = subprocess.run(
            command,
            cwd=str(BASE_DIR),
            capture_output=True,
            text=True,
            timeout=60
        )

        if result.returncode != 0:
            raise RuntimeError(
                result.stderr or "C++ compilation failed."
            )

    except FileNotFoundError:
        raise RuntimeError(
            "g++ compiler not found. Install and configure MSYS2 UCRT64."
        )

    except subprocess.TimeoutExpired:
        raise RuntimeError("C++ compilation timed out.")


# -----------------------------
# Run C++ analysis
# -----------------------------

def _fallback_python_safety_analysis(user_problem):
    text = user_problem.lower()
    category_keywords = [
        ("immediate_danger", "high", ["danger", "emergency", "attack", "weapon", "kidnap", "threat", "fire", "accident", "help me"]),
        ("harassment_women_safety", "high", ["harass", "stalk", "blackmail", "women", "girl", "abuse", "threaten"]),
        ("financial_fraud", "high", ["scam", "fraud", "bank", "jazzcash", "easypaisa", "otp", "pin", "stolen money", "transaction"]),
        ("cybercrime", "medium", ["hack", "cyber", "phishing", "account", "password", "facebook", "whatsapp", "instagram", "gmail"]),
        ("lost_documents", "medium", ["lost", "cnic", "passport", "id card", "license", "nadra", "document"]),
        ("police_complaint", "medium", ["police", "fir", "theft", "robbery", "stolen", "complaint"]),
        ("government_services", "low", ["nadra", "passport office", "government", "service", "certificate", "helpline"]),
    ]
    for category, urgency, keywords in category_keywords:
        matched = [kw for kw in keywords if kw in text]
        if matched:
            return {
                "category": category,
                "urgency": urgency,
                "matched_keywords": matched
            }
    return {
        "category": "general_safety",
        "urgency": "normal",
        "matched_keywords": []
    }


def analyze_with_cpp(user_problem):

    if not ENGINE_EXE.exists():
        try:
            compile_cpp()
        except RuntimeError:
            return _fallback_python_safety_analysis(user_problem)

    try:
        result = subprocess.run(
            [str(ENGINE_EXE)],
            input=user_problem,
            capture_output=True,
            text=True,
            encoding="utf-8",
            timeout=15,
            cwd=str(BASE_DIR)
        )

        if result.returncode != 0 or not result.stdout.strip():
            return _fallback_python_safety_analysis(user_problem)

        return json.loads(result.stdout)

    except (subprocess.TimeoutExpired, json.JSONDecodeError, OSError):
        return _fallback_python_safety_analysis(user_problem)


# -----------------------------
# Match official resources
# -----------------------------

def get_resources(category, resources_data):

    matched_resources = []

    for resource in resources_data.get("resources", []):

        applicable_categories = resource.get(
            "applies_to", []
        )

        if category in applicable_categories:
            matched_resources.append(resource)

    return matched_resources


# -----------------------------
# Main assistance function
# -----------------------------

def process_problem(user_problem, explicit_category=None):

    database = load_json(DATABASE_FILE)
    resources_data = load_json(RESOURCES_FILE)

    analysis = analyze_with_cpp(user_problem)

    category = (
        explicit_category
        if explicit_category and explicit_category in database.get("guidance", {})
        else analysis.get("category", "general_safety")
    )

    urgency = analysis.get(
        "urgency", "normal"
    )
    if explicit_category == "immediate_danger":
        urgency = "high"
    elif explicit_category in ("harassment_women_safety", "financial_fraud", "cybercrime"):
        urgency = "high" if urgency == "normal" else urgency

    guidance = database.get(
        "guidance", {}
    ).get(category)

    if guidance is None:
        category = "general_safety"

        guidance = database.get(
            "guidance", {}
        ).get(category, {})

    resources = get_resources(
        category,
        resources_data
    )

    return {
        "success": True,
        "module": "Smart Life & Safety Assistance",
        "category": category,
        "category_title": guidance.get(
            "title", "General Safety Assistance"
        ),
        "urgency": urgency,
        "matched_keywords": analysis.get(
            "matched_keywords", []
        ),
        "summary": guidance.get(
            "summary", ""
        ),
        "recommended_steps": guidance.get(
            "steps", []
        ),
        "learning_tips": guidance.get(
            "learning_tips", []
        ),
        "official_resources": resources,
        "notice": (
            "This system provides guidance and official "
            "contact information. It does not submit complaints "
            "or contact emergency services."
        )
    }


# -----------------------------
# Health check API
# -----------------------------

@app.route("/api/health", methods=["GET"])
def health_check():

    return jsonify({
        "success": True,
        "module": "Module 4",
        "status": "running",
        "cpp_engine": MAIN_CPP.exists()
        and ENGINE_CPP.exists()
    })


# -----------------------------
# Assistance API
# -----------------------------

@app.route("/api/assist", methods=["POST"])
def assist():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "error": "Please send valid JSON."
        }), 400

    user_problem = (
        data.get("problem")
        or data.get("query")
        or data.get("message")
        or data.get("user_input")
        or ""
    )
    explicit_category = str(data.get("category", "") or "").strip().lower() or None

    if not isinstance(user_problem, str):
        return jsonify({
            "success": False,
            "error": "Problem must be text."
        }), 400

    user_problem = user_problem.strip()

    if not user_problem and explicit_category:
        user_problem = explicit_category.replace("_", " ")

    if not user_problem:
        return jsonify({
            "success": False,
            "error": "Please describe your problem."
        }), 400

    try:
        response = process_problem(user_problem, explicit_category=explicit_category)
        return jsonify(response), 200

    except Exception as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 500


# -----------------------------
# Start Flask server
# -----------------------------

if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5004,
        debug=False
    )
