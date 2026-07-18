from flask import Blueprint, jsonify

cost_bp = Blueprint("cost", __name__)

@cost_bp.route("/api/cost")
def cost():

    return jsonify({
        "estimated_cost_saved": "$12,540",
        "gpu_utilization": "87%",
        "energy_efficiency": "91%",
        "monthly_compute_cost": "$48,300",
        "optimization_score": "94%"
    })