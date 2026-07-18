GPU_POOL = [
    {"id": "GPU-01", "status": "Available"},
    {"id": "GPU-02", "status": "Available"},
    {"id": "GPU-03", "status": "Busy"}
]

def assign_gpu():
    for gpu in GPU_POOL:
        if gpu["status"] == "Available":
            gpu["status"] = "Busy"
            return gpu

    return None