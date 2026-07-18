import os

class Config:
    DEBUG = True

    DATABASE = os.path.join(
        os.path.dirname(__file__),
        "orbitcompute.db"
    )