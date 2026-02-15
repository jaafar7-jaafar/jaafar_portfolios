import React, { useState, useEffect, useRef } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import "./App.css";

// Custom cursor component
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;

    const moveDot = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (dot) {
        dot.style.left = e.clientX + "px";
        dot.style.top = e.clientY + "px";
      }
    };

    const animateRing = () => {
      const dx = mousePos.current.x - ringPos.current.x;
      const dy = mousePos.current.y - ringPos.current.y;
      ringPos.current.x += dx * 0.12;
      ringPos.current.y += dy * 0.12;
      if (ring) {
        ring.style.left = ringPos.current.x + "px";
        ring.style.top = ringPos.current.y + "px";
      }
      animFrameRef.current = requestAnimationFrame(animateRing);
    };

    const handleMouseOver = (e) => {
      if (e.target.closest("a, button, [data-hover]")) {
        ring?.classList.add("expanded");
      } else {
        ring?.classList.remove("expanded");
      }
    };

    window.addEventListener("mousemove", moveDot);
    window.addEventListener("mouseover", handleMouseOver);
    animFrameRef.current = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener("mousemove", moveDot);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}

// Page transition wrapper
function PageTransition({ children }) {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState("fadeIn");

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage("fadeOut");
    }
  }, [location, displayLocation]);

  const handleAnimationEnd = () => {
    if (transitionStage === "fadeOut") {
      setTransitionStage("fadeIn");
      setDisplayLocation(location);
    }
  };

  return (
    <div
      className={`page-transition ${transitionStage}`}
      onAnimationEnd={handleAnimationEnd}
    >
      {children}
    </div>
  );
}

function AppContent() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loader-screen">
        <div className="loader-content">
          <div className="loader-logo">
            <span className="loader-letter" style={{ animationDelay: "0s" }}>
              J
            </span>
            <span className="loader-letter" style={{ animationDelay: "0.1s" }}>
              A
            </span>
            <span className="loader-letter" style={{ animationDelay: "0.2s" }}>
              A
            </span>
            <span className="loader-letter" style={{ animationDelay: "0.3s" }}>
              F
            </span>
             <span className="loader-letter" style={{ animationDelay: "0.4s" }}>
              A
            </span>
             <span className="loader-letter" style={{ animationDelay: "0.5s" }}>
              R
            </span>
          </div>
          <div className="loader-bar">
            <div className="loader-fill" />
          </div>
          <p className="loader-text">Initializing Portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <CustomCursor />
      <Navbar />
      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </PageTransition>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
