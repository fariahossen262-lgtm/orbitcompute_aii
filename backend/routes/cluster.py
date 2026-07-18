from flask import Blueprint, jsonify

cluster_bp = Blueprint("cluster", __name__)

@cluster_bp.route("/api/cluster")
def cluster():

    return jsonify({
        "cluster_name": "OrbitCompute Cluster",
        "total_nodes": 8,
        "active_nodes": 7,
        "offline_nodes": 1,
        "overall_health": "Healthy"
    })