from flask import Blueprint, jsonify
from database.db import get_connection

dashboard_bp = Blueprint("dashboard", __name__)

@dashboard_bp.route("/api/dashboard")
def dashboard():

    conn = get_connection()

    data = conn.execute("""
        SELECT *
        FROM dashboard
        LIMIT 1
    """).fetchone()

    conn.close()

    if data:
        return jsonify({
            "gpu_usage": data["gpu_usage"],
            "active_jobs": data["active_jobs"],
            "high_risk_objects": data["high_risk_objects"],
            "cluster_load": data["cluster_load"],
            "estimated_cost_saved": data["estimated_cost_saved"]
        })

    return jsonify({
        "message": "No dashboard data found"
    }), 404