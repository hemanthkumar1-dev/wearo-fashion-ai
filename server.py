
import os
import base64
from pathlib import Path
from urllib.parse import urlparse

import requests
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

WEARO_API_KEY = os.getenv("WEARO_API_KEY")
WEARO_URL = "https://api.wearo.io/functions/v1/tryon-api"

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"])
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024


@app.get("/api/health")
def health():
    return jsonify({
        "status": "running",
        "wearo_key_configured": bool(WEARO_API_KEY)
    })


@app.post("/api/tryon")
def try_on():
    if not WEARO_API_KEY:
        return jsonify({"error": "Wearo API key missing in .env"}), 500

    person_file = request.files.get("person")
    product_image = request.form.get("productImage", "").strip()
    clothing_type = request.form.get("clothingType", "Clothing")

    gender = request.form.get("gender", "").strip()
    product_gender = request.form.get("productGender", "").strip()

    # Validate product gender
    if gender not in ("Men", "Women"):
        return jsonify({
            "error": "Please select Men or Women collection."
        }), 400

    if product_gender not in ("Men", "Women"):
        return jsonify({
            "error": "Invalid product gender."
        }), 400

    if gender != product_gender:
        return jsonify({
            "error": "Gender mismatch. Please select an outfit from your collection."
        }), 403

    if not person_file:
        return jsonify({"error": "Please upload your photo."}), 400

    if not product_image:
        return jsonify({"error": "Product image is missing."}), 400

    parsed_url = urlparse(product_image)
    if parsed_url.scheme not in ("http", "https") or not parsed_url.netloc:
        return jsonify({"error": "Invalid product image URL."}), 400

    allowed_types = {
        "image/jpeg": "jpeg",
        "image/png": "png",
        "image/webp": "webp"
    }

    mime_type = person_file.mimetype

    if mime_type not in allowed_types:
        return jsonify({
            "error": "Upload a JPG, PNG or WebP photo."
        }), 400

    image_bytes = person_file.read()

    if len(image_bytes) < 1024:
        return jsonify({
            "error": "Photo is too small or empty."
        }), 400

    encoded_image = base64.b64encode(image_bytes).decode("utf-8")
    person_photo = f"data:{mime_type};base64,{encoded_image}"

    payload = {
        "userPhoto": person_photo,
        "productImage": product_image,
        "clothingType": clothing_type,
        "locale": "en"
    }

    headers = {
        "X-API-Key": WEARO_API_KEY,
        "Content-Type": "application/json"
    }

    try:
        response = requests.post(
            WEARO_URL,
            headers=headers,
            json=payload,
            timeout=180
        )

        try:
            data = response.json()
        except ValueError:
            return jsonify({
                "error": "Wearo returned an invalid response."
            }), 502

        if not response.ok:
            return jsonify({
                "error": data.get("error", "Wearo API request failed."),
                "details": data.get("errorCode")
            }), response.status_code

        if not data.get("success") or not data.get("resultUrl"):
            return jsonify({
                "error": "Try-on result was not returned."
            }), 502

        return jsonify({
            "success": True,
            "resultUrl": data["resultUrl"],
            "creditsRemaining": data.get("creditsRemaining")
        })

    except requests.Timeout:
        return jsonify({
            "error": "Try-on is taking too long. Please try again."
        }), 504

    except requests.RequestException:
        return jsonify({
            "error": "Could not connect to Wearo. Check your internet."
        }), 502


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
