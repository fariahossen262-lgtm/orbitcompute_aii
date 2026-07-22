from flask import Blueprint, jsonify
from database.db import get_gpu_status

gpu_bp = Blueprint("gpu", __name__)

@gpu_bp.route("/api/gpus", methods=["GET"])
def gpu_status():
    return jsonify(get_gpu_status())