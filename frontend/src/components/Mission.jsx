import "./Mission.css";
function Mission() {
  return (
    <section className="mission">

      <span className="section-tag">
        OUR MISSION
      </span>

      <h2>
        Powering the Future of
        <br />
        Space Computing
      </h2>

      <p>
        OrbitCompute AI intelligently schedules GPU workloads
        for satellite image processing, orbital traffic analysis,
        and mission-critical AI computations, ensuring maximum
        performance with minimum resource waste.
      </p>

      <div className="mission-cards">

        <div className="mission-card">
          <h3>⚡ Faster Processing</h3>
          <p>
            AI intelligently allocates GPU resources to reduce
            processing time for critical space workloads.
          </p>
        </div>

        <div className="mission-card">
          <h3>🛰️ Smart Scheduling</h3>
          <p>
            Automatically prioritizes mission-critical tasks
            while maintaining balanced GPU utilization.
          </p>
        </div>

        <div className="mission-card">
          <h3>🌍 Space Intelligence</h3>
          <p>
            Supports large-scale satellite monitoring,
            orbital prediction, and space traffic analysis.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Mission;