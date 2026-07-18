import { useEffect, useState } from "react";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    fetch("https://orbitcompute-ai-1.onrender.com/api/dashboard")
      .then((res) => res.json())
     .then((data) => {
  console.log("Dashboard API Data:", data);
  setDashboardData(data);
})
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="dashboard">
      <h2>OrbitCompute AI Dashboard</h2>

      <div className="dashboard-container">
        {/* GPU Cluster Status */}
        <div className="dashboard-card">
          
          <h3>⚡ GPU Cluster Status</h3>

          <div className="status">
            <span>GPU Node 01</span>
            <span>82%</span>
          </div>

          <div className="progress">
            <div className="bar one"></div>
          </div>

          <div className="status">
            <span>GPU Node 02</span>
            <span>65%</span>
          </div>

          <div className="progress">
            <div className="bar two"></div>
          </div>
        </div>

        {/* Active Missions */}
        <div className="dashboard-card">
          <h3>🛰 Active Missions</h3>

          <p>Satellite Data Processing</p>
          <p>Space Traffic Prediction</p>
          <p>Orbit Analysis Running</p>
        </div>

        {/* AI Scheduler */}
        <div className="dashboard-card">
          <h3>🧠 AI Scheduler</h3>

          <div className="ai-status">
            Optimizing Resources...
          </div>

          <p>Status: Active</p>
        </div>

        {/* Live System Data */}
        <div className="dashboard-card">
          <h3>📊 Live System Data</h3>

          {dashboardData ? (
            <>
              <p>⚡ GPU Usage: {dashboardData.gpu_usage}</p>
              <p>🛰 Active Jobs: {dashboardData.active_jobs}</p>
              <p>☄ High Risk Objects: {dashboardData.high_risk_objects}</p>
              <p>📡 Cluster Load: {dashboardData.cluster_load}</p>
              <p>💰 Cost Saved: {dashboardData.estimated_cost_saved}</p>
            </>
          ) : (
            <p>Loading...</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;