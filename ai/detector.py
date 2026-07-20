from ultralytics import YOLO

model = YOLO("models/yolo11n.pt")


def detect(frame):
    """
    Detect objects in a frame.
    """
    results = model(frame, verbose=False)

    return results