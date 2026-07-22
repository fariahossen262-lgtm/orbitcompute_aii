from flask import Blueprint, jsonify
from database.db import get_all_alerts

alerts_bp = Blueprint("alerts", __name__)

@alerts_bp.route("/api/alerts", methods=["GET"])
def alerts():
    return jsonify(get_all_alerts())