from flask import Blueprint, jsonify

gpu_bp = Blueprint("gpu", __name__)

@gpu_bp.route("/api/gpus")
def gpu_status():

    return jsonify([
        {
            "gpu": "GPU-01",
            "status": "Busy",
            "memory": "18GB / 24GB",
            "temperature": "63°C"
        },
        {
            "gpu": "GPU-02",
            "status": "Available",
            "memory": "4GB / 24GB",
            "temperature": "41°C"
        },
        {
            "gpu": "GPU-03",
            "status": "Busy",
            "memory": "21GB / 24GB",
            "temperature": "69°C"
        }
    ])