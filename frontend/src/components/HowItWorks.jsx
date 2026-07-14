function HowItWorks() {

  return (

    <section className="how-it-works">

      <h2>
        How OrbitCompute AI Works
      </h2>


      <div className="workflow">


        <div className="step-card">
          <span>🛰</span>
          <h3>Satellite Data</h3>
          <p>
            Collects and processes large-scale
            space traffic information.
          </p>
        </div>



        <div className="arrow">
          ↓
        </div>



        <div className="step-card">
          <span>🧠</span>
          <h3>AI Scheduler</h3>
          <p>
            Intelligently allocates GPU resources
            based on workload priority.
          </p>
        </div>



        <div className="arrow">
          ↓
        </div>



        <div className="step-card">
          <span>⚡</span>
          <h3>GPU Cluster</h3>
          <p>
            Optimizes computation performance
            for complex space analysis.
          </p>
        </div>



        <div className="arrow">
          ↓
        </div>



        <div className="step-card">
          <span>🌌</span>
          <h3>Insights</h3>
          <p>
            Generates intelligent predictions
            for space traffic management.
          </p>
        </div>


      </div>


    </section>

  );

}


export default HowItWorks;