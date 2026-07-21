-- =========================================
-- OrbitCompute AI Database Schema
-- =========================================

-- ============================
-- Jobs Table
-- ============================
CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    satellite_1 TEXT,
    satellite_2 TEXT,

    priority TEXT NOT NULL,
    collision_risk TEXT,

    gpu_required INTEGER,
    assigned_gpu TEXT,

    status TEXT DEFAULT 'Queued',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================
-- Detection History
-- ============================
CREATE TABLE IF NOT EXISTS detection_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    satellite_1 TEXT NOT NULL,
    satellite_2 TEXT NOT NULL,

    distance REAL NOT NULL,
    relative_speed REAL NOT NULL,
    ttc REAL NOT NULL,

    collision_risk TEXT NOT NULL,
    decision TEXT NOT NULL,

    priority TEXT,

    detected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================
-- GPU Status
-- ============================
CREATE TABLE IF NOT EXISTS gpu_status (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    gpu_name TEXT NOT NULL,
    utilization REAL,
    memory_used REAL,
    temperature REAL,
    status TEXT
);

-- ============================
-- Satellites
-- ============================
CREATE TABLE IF NOT EXISTS satellites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    satellite_name TEXT NOT NULL,
    orbit_type TEXT,
    altitude REAL,
    velocity REAL,
    collision_risk TEXT,
    status TEXT
);

-- ============================
-- Alerts
-- ============================
CREATE TABLE IF NOT EXISTS alerts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    alert_type TEXT,
    message TEXT,
    severity TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================
-- Dashboard
-- ============================
CREATE TABLE IF NOT EXISTS dashboard (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    gpu_usage TEXT,
    active_jobs INTEGER,
    high_risk_objects INTEGER,
    cluster_load TEXT,
    estimated_cost_saved TEXT
);