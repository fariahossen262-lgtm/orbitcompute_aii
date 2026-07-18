from flask import Blueprint, jsonify

system_bp = Blueprint("system", __name__)

@system_bp.route("/api/system")
def system_status():

    return jsonify({
        "cluster_status": "Healthy",
        "active_nodes": 4,
        "gpu_available": 7,
        "running_jobs": 12,
        "cpu_usage": "42%",
        "memory_usage": "61%"
    })