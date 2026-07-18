from flask import Blueprint, jsonify

satellites_bp = Blueprint("satellites", __name__)

SATELLITES = [
    {
        "id": 1,
        "name": "Starlink-2045",
        "orbit": "LEO",
        "velocity": "7.8 km/s",
        "risk": "Low"
    },
    {
        "id": 2,
        "name": "Sentinel-2A",
        "orbit": "Sun-Synchronous",
        "velocity": "7.5 km/s",
        "risk": "Medium"
    },
    {
        "id": 3,
        "name": "ISS",
        "orbit": "LEO",
        "velocity": "7.66 km/s",
        "risk": "High"
    }
]

@satellites_bp.route("/api/satellites")
def satellites():
    return jsonify(SATELLITES)