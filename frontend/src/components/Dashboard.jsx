import { useEffect, useState } from "react";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [satellites, setSatellites] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/dashboard")
      .then((res) => res.json())
     .then((data) => {
  console.log("Dashboard API Data:", data);
  setDashboardData(data);
})
      .catch((err) => console.error(err));
  }, []);
  useEffect(() => {
  fetch("http://127.0.0.1:5000/api/satellites")
    .then((res) => res.json())
    .then((data) => {
      console.log("Satellites:", data);
      setSatellites(data);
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
      <div className="dashboard-card">
  <h3>🛰 Live Satellites</h3>

  <table className="satellite-table">
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Orbit</th>
        <th>Status</th>
        <th>Velocity</th>
        <th>Altitude</th>
        <th>Risk</th>
      </tr>
    </thead>

    <tbody>
      {satellites.map((sat) => (
        <tr key={sat.id}>
          <td>{sat.id}</td>
          <td>{sat.satellite_name}</td>
          <td>{sat.orbit_type}</td>
          <td>{sat.status}</td>
          <td>{sat.velocity}</td>
          <td>{sat.altitude} km</td>
          <td>{sat.collision_risk}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    </section>
  );
}

export default Dashboard;