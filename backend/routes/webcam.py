from flask import Blueprint, Response
import cv2
from ultralytics import YOLO

from database.db import save_detection, save_job, save_alert

webcam_bp = Blueprint("webcam", __name__)

# Load YOLOv11 Model
model = YOLO("ai/yolo11n.pt")

# Open Webcam
camera = cv2.VideoCapture(0)


def generate_frames():

    while True:

        success, frame = camera.read()

        if not success:
            break

        # Run YOLO Detection
        results = model(frame)

        # Loop through detected objects
        for box in results[0].boxes:

            cls = int(box.cls[0])
            confidence = float(box.conf[0])

            object_name = model.names[cls]

            # Debug
            print(f"Detected: {object_name} ({confidence:.2f})")

            if confidence > 0.50:

                print("Saving to database...")

                try:

                    save_detection(
                        satellite_1=object_name.upper(),
                        satellite_2="CAMERA",
                        distance=0,
                        relative_speed=0,
                        ttc=0,
                        collision_risk="LOW",
                        decision="MONITOR",
                        priority="LOW"
                    )

                    save_job(
                        satellite_1=object_name.upper(),
                        satellite_2="CAMERA",
                        priority="LOW",
                        collision_risk="LOW",
                        gpu_required=1,
                        assigned_gpu="GPU-0",
                        status="RUNNING"
                    )

                    save_alert(
                        alert_type="Object Detection",
                        message=f"{object_name.upper()} detected",
                        severity="LOW"
                    )

                    print("Saved Successfully!")

                except Exception as e:

                    print("========== DATABASE ERROR ==========")
                    print(e)
                    print("====================================")

        # Draw Detection Boxes
        annotated_frame = results[0].plot()

        ret, buffer = cv2.imencode(".jpg", annotated_frame)

        frame = buffer.tobytes()

        yield (
            b'--frame\r\n'
            b'Content-Type: image/jpeg\r\n\r\n'
            + frame +
            b'\r\n'
        )


@webcam_bp.route("/api/video_feed")
def video_feed():

    return Response(
        generate_frames(),
        mimetype="multipart/x-mixed-replace; boundary=frame"
    )