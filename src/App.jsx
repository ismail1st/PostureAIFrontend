import "./App.css";
import { useState, useEffect } from "react";

import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Camera from "./components/Camera";
import ScoreCard from "./components/ScoreCard";
import PostureAlert from "./components/PostureAlert";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const [posture, setPosture] = useState({
    score: 92,
    status: "Good Posture",
    neck: "Excellent",
    shoulders: "Good",
    spine: "Good",
    recommendation:
      "Keep your shoulders relaxed and lift your chin slightly.",
  });

  const [isScanning, setIsScanning] = useState(true);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (!isScanning) return;

    if (countdown === 0) {
      setIsScanning(false);

      setTimeout(() => {
        setCountdown(3);
        setIsScanning(true);
      }, 5000);

      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, isScanning]);

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <>
      <Navbar />

      <PostureAlert posture={posture} />

      <main className="app">
        <section className="hero">
          <div>
            <h1>
              AI <span>Posture</span> Analyzer
            </h1>

            <p>
              Real-time posture monitoring powered by artificial intelligence.
              Improve your posture instantly with live analysis and smart
              recommendations.
            </p>
          </div>

          <div className="live-indicator">
            <span className="live-dot"></span>

            {isScanning
              ? `Scanning... ${countdown}`
              : "Analysis Complete"}
          </div>
        </section>

        <section className="dashboard">
          <div className="camera-panel">
            <div className="panel-header">
              <h2>📷 Live Camera</h2>
            </div>

            <Camera
              setPosture={setPosture}
              isScanning={isScanning}
            />
          </div>

          <div className="analysis-panel">
            <div className="panel-header">
              <h2>🤖 AI Analysis</h2>
            </div>

            <ScoreCard posture={posture} />
          </div>
        </section>

        <section className="stats-panel">
          <div className="stat">
            <h3>Session Time</h3>
            <p>00:00</p>
          </div>

          <div className="stat">
            <h3>Average Score</h3>
            <p>{posture.score}%</p>
          </div>

          <div className="stat">
            <h3>Frames</h3>
            <p>0</p>
          </div>

          <div className="stat">
            <h3>FPS</h3>
            <p>30</p>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;