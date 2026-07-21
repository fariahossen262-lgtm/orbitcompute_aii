from datetime import datetime

def predict_collision(satellite):

    result = {
        "satellite": satellite,
        "collision_probability": "8.2%",
        "risk_level": "Medium",
        "recommended_action": "Monitor Closely",
        "time": datetime.now().strftime("%H:%M:%S")
    }

    print(result)   

    return result