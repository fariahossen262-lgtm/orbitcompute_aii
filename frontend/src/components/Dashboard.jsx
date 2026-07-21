import { useEffect, useState } from "react";

function Dashboard() {
<<<<<<< HEAD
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
=======

  const [objectInfo, setObjectInfo] = useState({
    object: "--",
    confidence: "--",
    time: "--",
  });

  const [decision, setDecision] = useState("--");

  useEffect(() => {
  fetch("http://127.0.0.1:5000/api/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      satellite: "SAT-001",
    }),
  })
    .then((res) => res.json())
    .then((data) => {
  setObjectInfo({
  object: data.satellite,
  confidence: data.collision_probability,
  time: data.time,
});

  setDecision(data.recommended_action);
});

>>>>>>> 57502d1 (Integrate React dashboard with Flask prediction API)
}, []);

  return (
  
  
    <section className="dashboard">
      <h2>OrbitCompute AI Dashboard</h2>

      <div className="dashboard-container">

        <div className="dashboard-card">
          <h3>🎥 Live Video</h3>
          <p>Live Camera Feed</p>
        </div>

        <div className="dashboard-card">
          <h3>📦 Object Information</h3>
          <p>Object: {objectInfo.object}</p>
<p>Confidence: {objectInfo.confidence}</p>
<p>Time: {objectInfo.time}</p>
        </div>

        <div className="dashboard-card">
  <h3>🤖 AI Decision</h3>
  <p>{decision}</p>
</div>

        <div className="dashboard-card">
          <h3>💻 GPU Status</h3>
          <p>GPU Usage: --</p>
          <p>Memory: --</p>
        </div>

        <div className="dashboard-card">
          <h3>📋 Detection History</h3>

          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Object</th>
                <th>Decision</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>--</td>
                <td>--</td>
                <td>--</td>
              </tr>
            </tbody>
          </table>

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