# OrbitCompute AI Database Design

## Database Name

orbitcompute_ai

---

# Tables

## 1. Users

Purpose:
Stores user account information.

Columns

- id (Primary Key)
- full_name
- email
- password
- role
- created_at

---

## 2. GPUs

Purpose:
Stores GPU information.

Columns

- gpu_id (Primary Key)
- gpu_name
- total_memory
- available_memory
- utilization
- temperature
- status

---

## 3. Jobs

Purpose:
Stores submitted computational jobs.

Columns

- job_id (Primary Key)
- user_id (Foreign Key)
- job_name
- priority
- gpu_required
- status
- submission_time
- completion_time

---

## 4. Schedules

Purpose:
Stores AI scheduling decisions.

Columns

- schedule_id (Primary Key)
- job_id (Foreign Key)
- gpu_id (Foreign Key)
- predicted_execution_time
- confidence_score
- assigned_time

---

## 5. Analytics

Purpose:
Stores system performance statistics.

Columns

- analytics_id (Primary Key)
- total_jobs
- completed_jobs
- failed_jobs
- average_wait_time
- gpu_utilization
- generated_at

---

# Relationships

Users
│
└── Jobs
      │
      └── Schedules
                │
                └── GPUs

Analytics is connected to the whole system.

---

# Database Engine

- MySQL

---

# Future Improvements

- Multi-GPU Support
- Cluster Management
- Historical Performance Tracking
- AI Model Feedback Storage