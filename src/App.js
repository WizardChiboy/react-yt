import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="landing-root">
      {/* Background grid/particles */}
      <div className="landing-bg-pattern" />
      {/* Navbar */}
      <nav className={`landing-navbar${scrolled ? " scrolled" : ""}`}>
        <div className="landing-navbar-left">
          <span className="landing-logo">
            <span className="landing-logo-text">Puzzle</span>
          </span>
        </div>
        <div className="landing-navbar-center" />
        <div className="landing-navbar-right">
          <a href="#home" className="landing-nav-link">
            Home
          </a>
          <a href="#about" className="landing-nav-link">
            About
          </a>
          <a href="#customers" className="landing-nav-link">
            Customers
          </a>
          <a href="#security" className="landing-nav-link">
            Security
          </a>
          <button className="landing-login-btn">Login</button>
        </div>
      </nav>
      {/* Hero Section */}
      <main className="landing-hero">
        <div className="landing-hero-glow" />
        <div className="landing-hero-content">
          <h1 className="landing-hero-title">
            Make your complete finances make complete sense
          </h1>
          <p className="landing-hero-subtitle">
            Generate verifiable financial statements instantly. Know your real
            cash and freshest startup metrics right now. Dive into fully
            connected, traceable details to understand what really drives your
            business — today and over time.
          </p>
          <button className="landing-cta-btn">Try Puzzle for Free</button>
        </div>
        {/* Glassmorphic Panels */}
        <div className="landing-hero-panels">
          <div className="landing-panel landing-panel-left">
            <div className="landing-panel-glow landing-panel-glow-green" />
            <div className="landing-panel-content">
              {/* Wireframe UI */}
              <div className="landing-panel-graph landing-panel-graph-green" />
              <div className="landing-panel-metrics">
                <div className="landing-panel-metric" />
                <div className="landing-panel-metric" />
              </div>
            </div>
          </div>
          <div className="landing-panel landing-panel-center">
            <div className="landing-panel-glow landing-panel-glow-purple" />
            <div className="landing-panel-content">
              <div className="landing-panel-graph landing-panel-graph-purple" />
              <div className="landing-panel-metrics">
                <div className="landing-panel-metric" />
                <div className="landing-panel-metric" />
              </div>
            </div>
          </div>
          <div className="landing-panel landing-panel-right">
            <div className="landing-panel-glow landing-panel-glow-blue" />
            <div className="landing-panel-content">
              <div className="landing-panel-graph landing-panel-graph-blue" />
              <div className="landing-panel-metrics">
                <div className="landing-panel-metric" />
                <div className="landing-panel-metric" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
