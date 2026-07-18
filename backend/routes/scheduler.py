from flask import Blueprint, jsonify, request
from services.gpu_service import assign_gpu

scheduler_bp = Blueprint("scheduler", __name__)

@scheduler_bp.route("/api/scheduler", methods=["POST"])
def schedule_job():

    data = request.get_json()

    gpu = assign_gpu()

    if gpu:
        return jsonify({
            "job_name": data.get("job_name"),
            "assigned_gpu": gpu["id"],
            "status": "Running"
        })

    return jsonify({
        "message": "No GPU Available"
    }), 503