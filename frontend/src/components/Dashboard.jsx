import { useEffect, useState } from "react";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);

  const [satellites, setSatellites] = useState([]);
  const [detections, setDetections] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [gpus, setGpus] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // Dashboard
  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/dashboard")
      .then((res) => res.json())
      .then((data) => {
        console.log("Dashboard:", data);
        setDashboardData(data);
      })
      .catch((err) => console.error(err));
  }, []);

  // Satellites
  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/satellites")
      .then((res) => res.json())
      .then((data) => {
        setSatellites(
          Array.isArray(data)
            ? data
            : data.satellites || data.data || []
        );
      })
      .catch((err) => console.error(err));
  }, []);

  // Detection History
  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/detections")
      .then((res) => res.json())
      .then((data) => {
        setDetections(data.detections || []);
      })
      .catch((err) => console.error(err));
  }, []);

  // Jobs
  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/jobs")
      .then((res) => res.json())
      .then((data) => {
        setJobs(
          Array.isArray(data)
            ? data
            : data.jobs || data.data || []
        );
      })
      .catch((err) => console.error(err));
  }, []);

  // GPUs
  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/gpus")
      .then((res) => res.json())
      .then((data) => {
        setGpus(
          Array.isArray(data)
            ? data
            : data.gpus || data.data || []
        );
      })
      .catch((err) => console.error(err));
  }, []);

  // Alerts
  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/alerts")
      .then((res) => res.json())
      .then((data) => {
        setAlerts(
          Array.isArray(data)
            ? data
            : data.alerts || data.data || []
        );
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="dashboard">
      <h2>OrbitCompute AI Dashboard</h2>

      <div className="dashboard-card">
        <h3>📊 Live System Data</h3>

        {dashboardData ? (
          <>
            <p>GPU Usage: {dashboardData.gpu_usage}</p>
            <p>Active Jobs: {dashboardData.active_jobs}</p>
            <p>High Risk Objects: {dashboardData.high_risk_objects}</p>
            <p>Cluster Load: {dashboardData.cluster_load}</p>
          </>
        ) : (
          <p>Loading...</p>
        )}
      </div>

      <div className="dashboard-card">
        <h3>🛰 Live Satellites</h3>

        {satellites.slice(0, 20).map((sat) => (
          <p key={sat.id}>
            {sat.id} - {sat.satellite_name} - {sat.status}
          </p>
        ))}
      </div>

      <div className="dashboard-card">
        <h3>⚠ Detection History</h3>

        {detections.slice(0, 20).map((d) => (
          <p key={d.id}>
            {d.id} - {d.satellite_1} - {d.collision_risk}
          </p>
        ))}
      </div>
            <div className="dashboard-card">
        <h3>💼 Jobs</h3>

        {jobs.length > 0 ? (
          jobs.slice(0, 20).map((job) => (
            <p key={job.id}>
              {job.id} - {job.status}
            </p>
          ))
        ) : (
          <p>No jobs found.</p>
        )}
      </div>

      <div className="dashboard-card">
        <h3>🖥 GPU Status</h3>

        {gpus.length > 0 ? (
          gpus.slice(0, 10).map((gpu) => (
            <p key={gpu.id}>
              {gpu.gpu_name} - {gpu.status}
            </p>
          ))
        ) : (
          <p>No GPU data found.</p>
        )}
      </div>

      <div className="dashboard-card">
        <h3>🚨 Alerts</h3>

        {alerts.length > 0 ? (
          alerts.slice(0, 10).map((alert) => (
            <p key={alert.id}>
              {alert.message}
            </p>
          ))
        ) : (
          <p>No alerts.</p>
        )}
      </div>
    </section>
  );
}

export default Dashboard;