import joblib
import os
import pandas as pd


model_path = os.path.join(
    os.path.dirname(__file__),
    "risk_model.pkl"
)


model = joblib.load(model_path)



def predict_risk(distance, speed, ttc):
    """
    Predict collision risk using AI model.
    """

    data = pd.DataFrame(
        [[distance, speed, ttc]],
        columns=[
            "distance",
            "relative_speed",
            "ttc"
        ]
    )


    risk = model.predict(data)[0]


    probability = max(
        model.predict_proba(data)[0]
    )


    return risk, round(probability * 100, 2)