from flask import Blueprint, jsonify, request
from services.ai_service import predict_collision
from database.db import get_all_detections, get_detection_count

print(">>> prediction.py LOADED <<<")

prediction_bp = Blueprint("prediction", __name__)


# -----------------------------
# AI Prediction
# -----------------------------
@prediction_bp.route("/api/predict", methods=["POST"])
def predict():

    data = request.get_json()

    return jsonify(
        predict_collision(
            data.get("satellite")
        )
    )


# -----------------------------
# Detection History API
# -----------------------------
@prediction_bp.route("/api/detections", methods=["GET"])
def detections():

    print(">>> DETECTIONS API HIT <<<")

    return jsonify({
        "total": get_detection_count(),
        "detections": get_all_detections()
    })