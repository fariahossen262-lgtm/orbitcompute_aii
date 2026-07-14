# OrbitCompute AI API Documentation

## Base URL

http://localhost:5000

---

# Authentication

## Register

POST /api/register

Description:
Create a new user account.

Request Body

{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "********"
}

Response

{
    "message": "Registration successful"
}

---

## Login

POST /api/login

Request Body

{
    "email": "john@example.com",
    "password": "********"
}

Response

{
    "token": "JWT_TOKEN"
}

---

# Dashboard

## Get Dashboard Data

GET /api/dashboard

Response

{
    "total_jobs": 120,
    "running_jobs": 24,
    "available_gpus": 12,
    "gpu_usage": "82%"
}

---

# Jobs

## Submit Job

POST /api/jobs

Request Body

{
    "job_name": "Satellite Orbit Prediction",
    "gpu_required": 2,
    "priority": "High"
}

Response

{
    "message": "Job Submitted Successfully"
}

---

## Get All Jobs

GET /api/jobs

---

## Get Job Status

GET /api/jobs/{id}

---

# GPU

## GPU Status

GET /api/gpus

Response

[
    {
        "gpu_id": 1,
        "status": "Available",
        "usage": "45%"
    },
    {
        "gpu_id": 2,
        "status": "Busy",
        "usage": "96%"
    }
]

---

# AI Scheduler

## Predict Best GPU

POST /api/scheduler/predict

Response

{
    "recommended_gpu": 3,
    "confidence": "97%"
}

---

# Analytics

## Performance Report

GET /api/analytics

---

# Logout

POST /api/logout