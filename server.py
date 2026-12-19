
import os
import re
import base64
from pathlib import Path
from urllib.parse import urlparse

import requests
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# --------------------------------------------------
# CONFIGURATION
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

WEARO_API_KEY = os.getenv("WEARO_API_KEY")
WEARO_URL = "https://api.wearo.io/functions/v1/tryon-api"

app = Flask(__name__)
CORS(app)

# Maximum upload size: 10 MB
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024


# --------------------------------------------------
# PRIVACY PROTECTION
# --------------------------------------------------

RESTRICTED_WORDS = [
    "bra",
    "bras",
    "bralette",
    "panty",
    "panties",
    "underwear",
    "innerwear",
    "lingerie",
    "bikini",
    "swimwear",
    "swimsuit",
    "intimate",
    "nightwear",
    "undergarment",
    "undergarments",
]


def is_restricted_clothing(*values):
    """
    Checks clothing details for restricted categories.
    """

    combined_text = " ".join(
        str(value) for value in values if value
    ).lower()

    # Normalize separators
    combined_text = re.sub(r"[^a-z0-9]+", " ", combined_text)

    words = set(combined_text.split())

    return any(word in words for word in RESTRICTED_WORDS)


# --------------------------------------------------
# IMAGE VALIDATION
# --------------------------------------------------

def validate_image_signature(image_bytes, mime_type):
    """
    Checks whether uploaded image bytes match the
    declared image MIME type.
    """

    if mime_type == "image/jpeg":
        return image_bytes.startswith(b"\xff\xd8\xff")

    if mime_type == "image/png":
        return image_bytes.startswith(
            b"\x89PNG\r\n\x1a\n"
        )

    if mime_type == "image/webp":
        return (
            len(image_bytes) >= 12
            and image_bytes[:4] == b"RIFF"
            and image_bytes[8:12] == b"WEBP"
        )

    return False


# --------------------------------------------------
# HEALTH CHECK
# --------------------------------------------------

@app.get("/api/health")
def health():
    return jsonify({
        "status": "running",
        "wearo_key_configured": bool(WEARO_API_KEY)
    })


# --------------------------------------------------
# AI VIRTUAL TRY-ON API
# --------------------------------------------------

@app.post("/api/tryon")
def try_on():

    # Check API key
    if not WEARO_API_KEY:
        return jsonify({
            "success": False,
            "error": "Wearo API key missing in environment settings."
        }), 500

    # --------------------------------------------------
    # GET REQUEST DATA
    # --------------------------------------------------

    person_file = request.files.get("person")

    product_image = request.form.get(
        "productImage", ""
    ).strip()

    clothing_type = request.form.get(
        "clothingType", ""
    ).strip()

    product_name = request.form.get(
        "productName", ""
    ).strip()

    product_category = request.form.get(
        "productCategory", ""
    ).strip()

    gender = request.form.get(
        "gender", ""
    ).strip()

    product_gender = request.form.get(
        "productGender", ""
    ).strip()

    # --------------------------------------------------
    # GENDER VALIDATION
    # --------------------------------------------------

    if gender not in ("Men", "Women"):
        return jsonify({
            "success": False,
            "error": "Please select Men or Women collection."
        }), 400

    if product_gender not in ("Men", "Women"):
        return jsonify({
            "success": False,
            "error": "Invalid product gender."
        }), 400

    if gender != product_gender:
        return jsonify({
            "success": False,
            "error": (
                "Gender mismatch. Please select an outfit "
                "from your selected collection."
            )
        }), 403

    # --------------------------------------------------
    # RESTRICTED CLOTHING VALIDATION
    # --------------------------------------------------

    if is_restricted_clothing(
        clothing_type,
        product_name,
        product_category
    ):
        return jsonify({
            "success": False,
            "error": (
                "For privacy reasons, this clothing item "
                "is not available for AI Try-On."
            )
        }), 403

    if not clothing_type:
        return jsonify({
            "success": False,
            "error": "Clothing type is missing."
        }), 400

    if len(clothing_type) > 100:
        return jsonify({
            "success": False,
            "error": "Invalid clothing type."
        }), 400

    # --------------------------------------------------
    # PERSON PHOTO VALIDATION
    # --------------------------------------------------

    if not person_file:
        return jsonify({
            "success": False,
            "error": "Please upload your photo."
        }), 400

    allowed_types = {
        "image/jpeg",
        "image/png",
        "image/webp"
    }

    mime_type = person_file.mimetype

    if mime_type not in allowed_types:
        return jsonify({
            "success": False,
            "error": "Upload a JPG, PNG or WebP photo."
        }), 400

    image_bytes = person_file.read()

    if len(image_bytes) < 1024:
        return jsonify({
            "success": False,
            "error": "Photo is too small or empty."
        }), 400

    if not validate_image_signature(image_bytes, mime_type):
        return jsonify({
            "success": False,
            "error": "Invalid image file. Please upload a valid photo."
        }), 400

    # --------------------------------------------------
    # PRODUCT IMAGE URL VALIDATION
    # --------------------------------------------------

    if not product_image:
        return jsonify({
            "success": False,
            "error": "Product image is missing."
        }), 400

    parsed_url = urlparse(product_image)

    if (
        parsed_url.scheme not in ("http", "https")
        or not parsed_url.netloc
        or parsed_url.username
        or parsed_url.password
    ):
        return jsonify({
            "success": False,
            "error": "Invalid product image URL."
        }), 400

    if len(product_image) > 2048:
        return jsonify({
            "success": False,
            "error": "Product image URL is too long."
        }), 400

    # --------------------------------------------------
    # CONVERT PERSON IMAGE TO BASE64
    # --------------------------------------------------

    encoded_image = base64.b64encode(
        image_bytes
    ).decode("utf-8")

    person_photo = (
        f"data:{mime_type};base64,{encoded_image}"
    )

    # --------------------------------------------------
    # WEARO API PAYLOAD
    # --------------------------------------------------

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

    # --------------------------------------------------
    # CALL WEARO AI API
    # --------------------------------------------------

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
                "success": False,
                "error": "Wearo returned an invalid response."
            }), 502

        if not response.ok:
            return jsonify({
                "success": False,
                "error": data.get(
                    "error",
                    "Wearo API request failed."
                )
            }), 502

        if (
            not data.get("success")
            or not data.get("resultUrl")
        ):
            return jsonify({
                "success": False,
                "error": "Try-on result was not returned."
            }), 502

        # --------------------------------------------------
        # SUCCESS RESPONSE
        # --------------------------------------------------

        return jsonify({
            "success": True,
            "resultUrl": data["resultUrl"],
            "creditsRemaining": data.get(
                "creditsRemaining"
            )
        }), 200

    # --------------------------------------------------
    # ERROR HANDLING
    # --------------------------------------------------

    except requests.Timeout:

        return jsonify({
            "success": False,
            "error": (
                "Try-on is taking too long. "
                "Please try again."
            )
        }), 504

    except requests.RequestException:

        return jsonify({
            "success": False,
            "error": (
                "Could not connect to Wearo. "
                "Please check your internet connection."
            )
        }), 502


# --------------------------------------------------
# FILE SIZE ERROR
# --------------------------------------------------

@app.errorhandler(413)
def file_too_large(error):

    return jsonify({
        "success": False,
        "error": "Image size must be less than 10 MB."
    }), 413


# --------------------------------------------------
# RUN SERVER
# --------------------------------------------------

if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=False
    )
