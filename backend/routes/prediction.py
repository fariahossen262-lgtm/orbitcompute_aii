from flask import Blueprint, jsonify, request
from services.ai_service import predict_collision

prediction_bp = Blueprint("prediction", __name__)

@prediction_bp.route("/api/predict", methods=["POST"])
def predict():

    data = request.get_json()

    return jsonify(
        predict_collision(
            data.get("satellite")
        )
    )