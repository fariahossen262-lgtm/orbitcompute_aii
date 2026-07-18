from flask import Blueprint, jsonify

alerts_bp = Blueprint("alerts", __name__)

@alerts_bp.route("/api/alerts")
def alerts():

    return jsonify([
        {
            "id": 1,
            "type": "Collision Risk",
            "satellite": "ISS",
            "severity": "High"
        },
        {
            "id": 2,
            "type": "GPU Overload",
            "gpu": "GPU-03",
            "severity": "Medium"
        }
    ])