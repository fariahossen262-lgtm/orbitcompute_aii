import "./hero.css";
import { useNavigate } from "react-router-dom";

function Hero() {

  const navigate = useNavigate();

  return (
    <section className="hero">

      <div className="hero-text">

        <span className="brand">
          ORBITCOMPUTE AI
        </span>

        <h1>
          Intelligent GPU Scheduling
          <br />
          for Space Traffic Analysis
        </h1>

        <p>
          AI-powered computing infrastructure
          designed for the future of space intelligence.
          Optimizing GPU resources for advanced space missions.
        </p>

        <button onClick={() => navigate("/explore")}>
          Explore System
        </button>

      </div>

      <div className="hero-right">

        <div className="status-card top">
          <span className="status-title">
            GPU CLUSTER
          </span>

          <h3>98%</h3>

          <p>ONLINE 🟢</p>
        </div>

        <div className="hero-rocket">
          🚀
        </div>

        <div className="status-card bottom">
          <span className="status-title">
            SATELLITES
          </span>

          <h3>148</h3>

          <p>TRACKED 🛰️</p>
        </div>

      </div>

    </section>
  );
}

export default Hero;