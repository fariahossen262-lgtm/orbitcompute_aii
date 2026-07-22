import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import galaxy from "./assets/galaxy.jpg";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Mission from "./components/Mission";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Dashboard from "./components/Dashboard";
import Technology from "./components/Technology";
import Footer from "./components/Footer";
import RocketCursor from "./components/RocketCursor";
import Explore from "./components/Explore";

function Home({ apiStatus }) {
  return (
    <>
      <RocketCursor />

      <Navbar />

      <p
        style={{
          color: "#00ff99",
          textAlign: "center",
          fontWeight: "bold",
          marginTop: "10px",
        }}
      >
        Backend Status: {apiStatus}
      </p>

      <Hero />

      <Mission />

      <Features />

      <HowItWorks />

      <Dashboard />

      <Technology />

      <Footer />
    </>
  );
}

function App() {
  const [apiStatus, setApiStatus] = useState("Checking...");

  useEffect(() => {
    fetch("https://orbitcompute-ai-1.onrender.com/api/health")
      .then((res) => res.json())
      .then((data) => {
        setApiStatus(data.message);
      })
      .catch(() => {
        setApiStatus("Backend Offline");
      });
  }, []);

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${galaxy})`,
      }}
    >
      <Routes>
        <Route
          path="/"
          element={<Home apiStatus={apiStatus} />}
        />

        <Route
          path="/explore"
          element={<Explore />}
        />
      </Routes>
    </div>
  );
}

export default App;