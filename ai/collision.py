def predict_collision(distance, relative_speed, ttc):
    """
    Satellite collision risk prediction
    """

    # Very close approach
    if distance < 100 and ttc < 120:
        return "CRITICAL"

    # High probability collision
    elif distance < 500 and ttc < 300:
        return "HIGH"

    # Monitoring zone
    elif ttc < 900:
        return "MEDIUM"

    else:
        return "LOW"