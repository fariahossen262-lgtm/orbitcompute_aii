from flask import Blueprint, jsonify

dashboard_bp = Blueprint("dashboard", __name__)

@dashboard_bp.route("/api/dashboard")
def dashboard():

    return jsonify({
        "active_jobs": 5,
        "gpu_usage": "67%",
        "high_risk_objects": 2,
        "cluster_load": "Medium",
        "estimated_cost_saved": "$1250"
    })