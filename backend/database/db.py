import sqlite3

DATABASE = "orbitcompute.db"

def get_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            job_name TEXT NOT NULL,
            priority TEXT NOT NULL,
            status TEXT NOT NULL
        )
    """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS dashboard (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            gpu_usage TEXT,
            active_jobs INTEGER,
            high_risk_objects INTEGER,
            cluster_load TEXT,
            estimated_cost_saved TEXT
        )
    """)

    cursor = conn.execute("SELECT COUNT(*) FROM dashboard")
    count = cursor.fetchone()[0]

    if count == 0:
        conn.execute("""
            INSERT INTO dashboard
            (gpu_usage, active_jobs, high_risk_objects, cluster_load, estimated_cost_saved)
            VALUES
            ('91%', 12, 4, 'High', '$3200')
        """)

    conn.commit()
    conn.close()