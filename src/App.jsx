import "./App.css";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Camera from "./components/Camera";
import ScoreCard from "./components/ScoreCard";

function App() {

  const [posture, setPosture] = useState({
    score: 92,
    status: "Good Posture",
    neck: "Excellent",
    shoulders: "Good",
    spine: "Good",
    recommendation:
      "Keep your shoulders relaxed and lift your chin slightly.",
  });

  return (
    <>
      <Navbar />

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
            Live Detection
          </div>
        </section>

        <section className="dashboard">

          <div className="camera-panel">

            <div className="panel-header">
              <h2>📷 Live Camera</h2>
            </div>

            <Camera setPosture={setPosture} />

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