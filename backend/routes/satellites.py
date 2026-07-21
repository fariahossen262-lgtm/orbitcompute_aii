from flask import Blueprint, jsonify
import sqlite3

satellites_bp = Blueprint("satellites", __name__)

DATABASE = "backend/orbitcompute.db"


@satellites_bp.route("/api/satellites")
def satellites():

    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row

    rows = conn.execute("""
        SELECT *
        FROM satellites
        ORDER BY id DESC
    """).fetchall()

    conn.close()

    return jsonify([dict(row) for row in rows])