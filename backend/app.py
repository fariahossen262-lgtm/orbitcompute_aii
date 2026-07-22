from flask import Flask
from flask_cors import CORS
from config import Config
from routes.health import health_bp
from routes.jobs import jobs_bp
from routes.scheduler import scheduler_bp
from routes.dashboard import dashboard_bp
from database.db import init_db
from routes.satellites import satellites_bp
from routes.prediction import prediction_bp
from routes.system import system_bp
from routes.gpu import gpu_bp
from routes.cost import cost_bp
from routes.cluster import cluster_bp
from routes.alerts import alerts_bp
from routes.webcam import webcam_bp

app = Flask(__name__)
init_db()
app.config.from_object(Config)

CORS(app)

app.register_blueprint(health_bp)
app.register_blueprint(jobs_bp)
app.register_blueprint(scheduler_bp)
app.register_blueprint(dashboard_bp)
app.register_blueprint(satellites_bp)
app.register_blueprint(prediction_bp)
app.register_blueprint(system_bp)
app.register_blueprint(alerts_bp)
app.register_blueprint(gpu_bp)
app.register_blueprint(cost_bp)
app.register_blueprint(cluster_bp)
app.register_blueprint(webcam_bp)

if __name__ == "__main__":
    app.run(debug=True)