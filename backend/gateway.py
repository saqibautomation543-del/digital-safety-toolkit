import json
import os
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

from flask import Flask, request, jsonify, Response, send_from_directory

FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"

app = Flask(__name__)

# ==========================================
# MODULE CONFIGURATION
# ==========================================

MODULES = {
    "recovery": "http://127.0.0.1:5001",
    "link": "http://127.0.0.1:5002",
    "financial": "http://127.0.0.1:5003",
    "safety": "http://127.0.0.1:5004"
}

# ==========================================
# CORS CONFIGURATION
# ==========================================

@app.after_request
def add_cors_headers(response):
    origin = request.headers.get("Origin", "")

    allowed_origins = [
        "http://localhost:8000",
        "http://127.0.0.1:8000",
        "http://localhost:8001",
        "http://127.0.0.1:8001",
        "https://dst-vercel-deploy.vercel.app",
        "https://saqibautomation543-del.github.io"
    ]
    extra_origins = os.getenv("ALLOWED_ORIGINS", "")
    if extra_origins:
        allowed_origins.extend(
            o.strip() for o in extra_origins.split(",") if o.strip()
        )

    if origin in allowed_origins or origin.endswith(".trycloudflare.com") or origin.endswith(".github.io") or origin.startswith("http://10.53.52.187:"):
        response.headers["Access-Control-Allow-Origin"] = origin

    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    response.headers["Vary"] = "Origin"

    return response


# ==========================================
# MODULE COMMUNICATION
# ==========================================

def forward_request(module, endpoint, method="POST", payload=None):

    if module not in MODULES:
        return jsonify({
            "success": False,
            "error": "Invalid module."
        }), 400

    base_url = MODULES[module]
    url = base_url + endpoint

    body = None

    if payload is not None:
        body = json.dumps(payload).encode("utf-8")

    req = Request(
        url,
        data=body,
        headers={
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        method=method
    )

    try:
        with urlopen(req, timeout=60) as response:

            result = response.read().decode("utf-8")

            return Response(
                result,
                status=response.status,
                content_type="application/json; charset=utf-8"
            )

    except HTTPError as error:

        result = error.read().decode(
            "utf-8",
            errors="replace"
        )

        return Response(
            result,
            status=error.code,
            content_type="application/json; charset=utf-8"
        )

    except (URLError, TimeoutError, OSError):

        return jsonify({
            "success": False,
            "error": "The requested module is currently unavailable.",
            "module": module
        }), 503


# ==========================================
# GATEWAY HEALTH CHECK
# ==========================================

@app.route("/api/health", methods=["GET"])
def health():

    health_paths = {
        "recovery": "/",
        "link": "/",
        "financial": "/api/health",
        "safety": "/api/health"
    }

    statuses = {}
    details = {}

    for name, base_url in MODULES.items():

        try:
            url = base_url + health_paths[name]

            with urlopen(url, timeout=5) as response:

                raw_data = response.read().decode("utf-8")
                data = json.loads(raw_data)

                statuses[name] = (
                    response.status == 200
                    and isinstance(data, dict)
                    and bool(data)
                )

                details[name] = {
                    "http_status": response.status,
                    "response": data
                }

        except Exception as error:

            statuses[name] = False

            details[name] = {
                "error": str(error)
            }

    return jsonify({
        "success": True,
        "gateway": "running",
        "all_modules_connected": all(statuses.values()),
        "modules": statuses,
        "diagnostics": details
    })
# ==========================================
# MODULE 1: RECOVERY ASSISTANT
# ==========================================

@app.route("/api/recovery", methods=["POST"])
def recovery():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "error": "Valid JSON required."
        }), 400

    return forward_request(
        "recovery",
        "/api/recovery",
        payload=data
    )


# ==========================================
# MODULE 2: LINK & WEBSITE ANALYZER
# ==========================================

@app.route("/api/analyze-link", methods=["POST"])
def analyze_link():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "error": "Valid JSON required."
        }), 400

    return forward_request(
        "link",
        "/api/analyze",
        payload=data
    )


# ==========================================
# MODULE 3: FINANCIAL SMS ANALYZER
# ==========================================

@app.route("/api/financial", methods=["POST"])
def financial():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "error": "Valid JSON required."
        }), 400

    return forward_request(
        "financial",
        "/api/analyze",
        payload=data
    )


@app.route("/api/institutions", methods=["GET"])
def institutions():

    return forward_request(
        "financial",
        "/api/institutions",
        method="GET"
    )


# ==========================================
# MODULE 4: SAFETY ASSISTANCE
# ==========================================

@app.route("/api/assist", methods=["POST"])
def assist():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "error": "Valid JSON required."
        }), 400

    return forward_request(
        "safety",
        "/api/assist",
        payload=data
    )


# ==========================================
# SERVE FRONTEND STATIC ASSETS (SAME-ORIGIN MOBILE & TUNNEL SUPPORT)
# ==========================================

@app.route("/", methods=["GET"])
def serve_index():
    if FRONTEND_DIR.is_dir():
        return send_from_directory(FRONTEND_DIR, "index.html")
    return jsonify({"gateway": "running", "frontend": "not_bundled"})


@app.route("/<path:asset_path>", methods=["GET"])
def serve_frontend_asset(asset_path):
    if asset_path.startswith("api/"):
        return jsonify({"success": False, "error": "API route not found."}), 404
    if FRONTEND_DIR.is_dir():
        target = (FRONTEND_DIR / asset_path).resolve()
        try:
            target.relative_to(FRONTEND_DIR.resolve())
        except ValueError:
            return jsonify({"success": False, "error": "Invalid path."}), 400
        if target.is_file():
            return send_from_directory(FRONTEND_DIR, asset_path)
    return jsonify({"success": False, "error": "Resource not found."}), 404


# ==========================================
# START CENTRAL API GATEWAY
# ==========================================

if __name__ == "__main__":

    print("=" * 50)
    print("DIGITAL SAFETY TOOLKIT")
    print("CENTRAL API GATEWAY")
    print("=" * 50)

    print("Gateway: http://127.0.0.1:5000")
    print("Recovery: http://127.0.0.1:5001")
    print("Link Analyzer: http://127.0.0.1:5002")
    print("Financial Analyzer: http://127.0.0.1:5003")
    print("Safety Assistance: http://127.0.0.1:5004")

    print("=" * 50)

    host = os.getenv("GATEWAY_HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "5000"))

    app.run(
        host=host,
        port=port,
        debug=False
    )