def make_decision(risk):
    """
    Generate satellite collision avoidance decision
    based on predicted risk.
    """

    if risk == "CRITICAL":
        return "COLLISION AVOIDANCE MANEUVER REQUIRED"

    elif risk == "HIGH":
        return "ORBIT ADJUSTMENT REQUIRED"

    elif risk == "MEDIUM":
        return "MONITOR TRAJECTORY"

    else:
        return "NO ACTION REQUIRED"