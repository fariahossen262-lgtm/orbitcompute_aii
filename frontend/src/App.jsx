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


function App() {

  return (

    <div
      className="app"
      style={{
        backgroundImage: `url(${galaxy})`,
      }}
    >

      <RocketCursor />

      <Navbar />

      <Hero />

      <Mission />

      <Features />

      <HowItWorks />

      <Dashboard />

      <Technology />

      <Footer />


    </div>

  );

}


export default App;