from flask import Blueprint, jsonify, request
from database.db import get_connection

jobs_bp = Blueprint("jobs", __name__)

@jobs_bp.route("/api/jobs", methods=["GET"])
def get_jobs():
    conn = get_connection()

    jobs = conn.execute("SELECT * FROM jobs").fetchall()

    conn.close()

    return jsonify([dict(job) for job in jobs])


@jobs_bp.route("/api/jobs", methods=["POST"])
def add_job():
    data = request.get_json()

    conn = get_connection()

    cursor = conn.execute(
        """
        INSERT INTO jobs(job_name, priority, status)
        VALUES (?, ?, ?)
        """,
        (
            data["job_name"],
            data["priority"],
            "Queued"
        )
    )

    conn.commit()

    job_id = cursor.lastrowid

    conn.close()

    return jsonify({
        "id": job_id,
        "job_name": data["job_name"],
        "priority": data["priority"],
        "status": "Queued"
    }), 201