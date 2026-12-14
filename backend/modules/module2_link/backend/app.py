"""
CyberShield AI
Module 2: Link & Website Scam Analyzer

Flask backend:
- Receives website URLs.
- Sends URLs to the C++ analysis engine.
- Returns structured security reports.
- Works locally without external AI APIs.
"""

from flask import Flask, request, jsonify
from url_engine import analyze_url

app = Flask(__name__)

# Limit incoming request size
app.config["MAX_CONTENT_LENGTH"] = 16 * 1024


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "project": "CyberShield AI",
        "module": "Link & Website Scam Analyzer",
        "status": "running",
        "mode": "local"
    })


@app.route("/api/analyze", methods=["POST"])
def analyze_website():

    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "success": False,
                "error": "Please send valid JSON data."
            }), 400

        url = data.get("url", "")

        if not isinstance(url, str) or not url.strip():
            return jsonify({
                "success": False,
                "error": "Website URL is required."
            }), 400

        url = url.strip()

        if len(url) > 2048:
            return jsonify({
                "success": False,
                "error": "URL is too long. Maximum length is 2048 characters."
            }), 400

        # Send URL to the C++ analysis engine
        result = analyze_url(url)

        return jsonify({
            "success": True,
            "module": "Link & Website Scam Analyzer",
            "analysis": result
        }), 200

    except RuntimeError as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 503

    except Exception:
        app.logger.exception("Unexpected analysis error")

        return jsonify({
            "success": False,
            "error": "An unexpected server error occurred."
        }), 500


if __name__ == "__main__":
    print("CyberShield AI - Module 2")
    print("Link & Website Scam Analyzer")
    print("Local server: http://127.0.0.1:5000")

    app.run(
        host="127.0.0.1",
        port=5002,
        debug=False
    )
