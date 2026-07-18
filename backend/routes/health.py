from flask import Blueprint, jsonify

health_bp = Blueprint("health", __name__)

@health_bp.route("/")
def home():
    return jsonify({
        "project": "OrbitCompute AI",
        "status": "Backend Running",
        "version": "1.0"
    })

@health_bp.route("/api/health")
def health():
    return jsonify({
        "success": True,
        "message": "API is healthy"
    })