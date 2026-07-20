import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib
import os


# Sample satellite collision dataset
data = {
    "distance": [
        50,100,200,300,500,
        800,1000,1500,
        30,80,250
    ],

    "relative_speed": [
        8,6,4,3,2,
        1,0.5,0.2,
        10,7,3
    ],

    "ttc": [
        6,16,50,100,250,
        800,2000,5000,
        3,11,83
    ],

    "risk":[
        "CRITICAL",
        "HIGH",
        "HIGH",
        "MEDIUM",
        "MEDIUM",
        "LOW",
        "LOW",
        "LOW",
        "CRITICAL",
        "HIGH",
        "MEDIUM"
    ]
}


df = pd.DataFrame(data)


X = df[
    [
        "distance",
        "relative_speed",
        "ttc"
    ]
]


y = df["risk"]



model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)


model.fit(X,y)



os.makedirs(
    "../model",
    exist_ok=True
)


joblib.dump(
    model,
    "../model/risk_model.pkl"
)


print("AI Risk Model Trained Successfully")