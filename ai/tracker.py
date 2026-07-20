from ultralytics import YOLO

model = YOLO("yolo11n.pt")


def track(frame):
    """
    Track objects in a frame.
    """
    results = model.track(
        frame,
        persist=True,
        verbose=False
    )

    return results