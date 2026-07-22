import sqlite3
import os

# Database path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE = os.path.join(BASE_DIR, "../orbitcompute.db")

# Schema file path
SCHEMA_PATH = os.path.join(BASE_DIR, "../../sql/schema.sql")


def get_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn



def init_db():
    """
    Create all tables from schema.sql
    """

    print("========== INIT DB ==========")
    print("Database Path:", DATABASE)
    print("Schema Path:", SCHEMA_PATH)
    print("Database absolute path:", os.path.abspath(DATABASE))
    print("Schema exists:", os.path.exists(SCHEMA_PATH))
    print("Database exists:", os.path.exists(DATABASE))

    conn = get_connection()


    with open(SCHEMA_PATH, "r", encoding="utf-8") as f:
        conn.executescript(f.read())

    conn.commit()
    conn.close()

    print("Database initialized successfully.")


# -----------------------------
# Detection History
# -----------------------------
def save_detection(
    satellite_1,
    satellite_2,
    distance,
    relative_speed,
    ttc,
    collision_risk,
    decision,
    priority
):
    conn = get_connection()

    conn.execute("""
        INSERT INTO detection_history (
            satellite_1,
            satellite_2,
            distance,
            relative_speed,
            ttc,
            collision_risk,
            decision,
            priority
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        satellite_1,
        satellite_2,
        distance,
        relative_speed,
        ttc,
        collision_risk,
        decision,
        priority
    ))

    conn.commit()
    cleanup_old_detections()
    conn.close()


# -----------------------------
# Jobs
# -----------------------------
def save_job(
    satellite_1,
    satellite_2,
    priority,
    collision_risk,
    gpu_required,
    assigned_gpu,
    status
):
    conn = get_connection()

    conn.execute("""
        INSERT INTO jobs (
            satellite_1,
            satellite_2,
            priority,
            collision_risk,
            gpu_required,
            assigned_gpu,
            status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (
        satellite_1,
        satellite_2,
        priority,
        collision_risk,
        gpu_required,
        assigned_gpu,
        status
    ))

    conn.commit()
    conn.close()


# -----------------------------
# GPU Status
# -----------------------------
def save_gpu_status(
    gpu_name,
    utilization,
    memory_used,
    temperature,
    status
):
    conn = get_connection()

    conn.execute("""
        INSERT INTO gpu_status (
            gpu_name,
            utilization,
            memory_used,
            temperature,
            status
        )
        VALUES (?, ?, ?, ?, ?)
    """, (
        gpu_name,
        utilization,
        memory_used,
        temperature,
        status
    ))

    conn.commit()
    conn.close()


# -----------------------------
# Alerts
# -----------------------------
def save_alert(
    alert_type,
    message,
    severity
):
    conn = get_connection()

    conn.execute("""
        INSERT INTO alerts (
            alert_type,
            message,
            severity
        )
        VALUES (?, ?, ?)
    """, (
        alert_type,
        message,
        severity
    ))

    conn.commit()
    conn.close()


# -----------------------------
# Dashboard
# -----------------------------
def update_dashboard(
    gpu_usage,
    active_jobs,
    high_risk_objects,
    cluster_load,
    estimated_cost_saved
):
    conn = get_connection()

    conn.execute("DELETE FROM dashboard")

    conn.execute("""
        INSERT INTO dashboard (
            gpu_usage,
            active_jobs,
            high_risk_objects,
            cluster_load,
            estimated_cost_saved
        )
        VALUES (?, ?, ?, ?, ?)
    """, (
        gpu_usage,
        active_jobs,
        high_risk_objects,
        cluster_load,
        estimated_cost_saved
    ))

    conn.commit()
    conn.close() 

    
# Satellites
def save_satellite(
    satellite_name,
    orbit_type,
    altitude,
    velocity,
    collision_risk,
    status
):
    conn = get_connection()

    conn.execute("""
        INSERT INTO satellites (
            satellite_name,
            orbit_type,
            altitude,
            velocity,
            collision_risk,
            status
        )
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        satellite_name,
        orbit_type,
        altitude,
        velocity,
        collision_risk,
        status
    ))

    conn.commit()
    conn.close()

# -----------------------------
# Read Detection History
# -----------------------------
def get_all_detections():
    conn = get_connection()

    rows = conn.execute("""
        SELECT *
        FROM detection_history
        ORDER BY id DESC
        LIMIT 20
    """).fetchall()

    conn.close()

    return [dict(row) for row in rows]



# -----------------------------
# Read Jobs
# -----------------------------
def get_all_jobs():
    conn = get_connection()

    rows = conn.execute("""
        SELECT *
        FROM jobs
        ORDER BY id DESC
        LIMIT 20
    """).fetchall()

    conn.close()

    return [dict(row) for row in rows]


# -----------------------------
# Read GPU Status
# -----------------------------
def get_gpu_status():
    conn = get_connection()

    rows = conn.execute("""
        SELECT *
        FROM gpu_status
        ORDER BY id DESC
        LIMIT 20
    """).fetchall()

    conn.close()

    return [dict(row) for row in rows]


# -----------------------------
# Read Alerts
# -----------------------------
def get_all_alerts():
    conn = get_connection()

    rows = conn.execute("""
        SELECT *
        FROM alerts
        ORDER BY id DESC
        LIMIT 20
    """).fetchall()

    conn.close()

    return [dict(row) for row in rows]
from datetime import datetime, timedelta

def cleanup_old_detections():
    conn = get_connection()

    conn.execute("""
        DELETE FROM detection_history
        WHERE detected_at < datetime('now','-3 day')
    """)

    conn.commit()
    conn.close()

# -----------------------------
# Total Detection Count
# -----------------------------
def get_detection_count():
    conn = get_connection()

    total = conn.execute("""
        SELECT COUNT(*) AS total
        FROM detection_history
    """).fetchone()["total"]

    conn.close()

    return total