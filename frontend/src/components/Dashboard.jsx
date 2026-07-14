function Dashboard() {

  return (

    <section className="dashboard">

      <h2>
        OrbitCompute AI Dashboard
      </h2>


      <div className="dashboard-container">


        <div className="dashboard-card">

          <h3>
            ⚡ GPU Cluster Status
          </h3>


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




        <div className="dashboard-card">

          <h3>
            🛰 Active Missions
          </h3>


          <p>
            Satellite Data Processing
          </p>

          <p>
            Space Traffic Prediction
          </p>

          <p>
            Orbit Analysis Running
          </p>


        </div>




        <div className="dashboard-card">

          <h3>
            🧠 AI Scheduler
          </h3>


          <div className="ai-status">
            Optimizing Resources...
          </div>


          <p>
            Status: Active
          </p>


        </div>


      </div>


    </section>

  );

}


export default Dashboard;