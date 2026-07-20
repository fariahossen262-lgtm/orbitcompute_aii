import cv2
from ultralytics import YOLO

model = YOLO("models/yolo11n.pt")

cap = cv2.VideoCapture("videos/space.mp4")

while True:
    ret, frame = cap.read()

    if not ret:
        break

    results = model(frame)

    annotated = results[0].plot()

    cv2.imshow("Space Detection", annotated)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()