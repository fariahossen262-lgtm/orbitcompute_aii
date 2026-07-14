# OrbitCompute AI System Architecture

## Overview

OrbitCompute AI is a smart GPU scheduling platform designed for space traffic analysis workloads.

The platform allows researchers and administrators to submit computational jobs. These jobs are analyzed by an AI scheduling engine, which selects the most suitable GPU based on workload, availability, and resource utilization.

The backend communicates with both the AI engine and the database to provide real-time scheduling decisions and performance analytics.

---

## High-Level Architecture

```
                    User
                      │
                      ▼
          ┌─────────────────────┐
          │   Web Frontend       │
          │ HTML • CSS • JS      │
          └──────────┬───────────┘
                     │
                     ▼
          ┌─────────────────────┐
          │   Flask Backend     │
          └──────────┬───────────┘
                     │
        ┌────────────┴────────────┐
        ▼                         ▼
┌─────────────────┐      ┌────────────────┐
│   AI Scheduler  │      │ MySQL Database │
└─────────────────┘      └────────────────┘
        │
        ▼
 GPU Cluster Resource Allocation
```

---

## Components

### Frontend
- Interactive dashboard
- Space-themed visualization
- Job submission interface
- Real-time monitoring

### Backend
- Authentication
- API services
- Request validation
- Scheduler communication

### AI Engine
- Intelligent GPU selection
- Queue optimization
- Resource prediction

### Database
- Users
- Jobs
- GPU Information
- Scheduling Logs
- Analytics

---

## Workflow

1. User logs in.
2. User submits a computational job.
3. Backend validates the request.
4. AI Scheduler analyzes GPU availability.
5. Best GPU is selected.
6. Database stores scheduling information.
7. Dashboard displays live job status.