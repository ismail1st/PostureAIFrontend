import "./App.css";

import Navbar from "./components/Navbar";
import Camera from "./components/Camera";
import ScoreCard from "./components/ScoreCard";

function App() {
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

            <Camera />

          </div>

          <div className="analysis-panel">

            <div className="panel-header">
              <h2>🤖 AI Analysis</h2>
            </div>

            <ScoreCard />

          </div>

        </section>

        <section className="stats-panel">

          <div className="stat">
            <h3>Session Time</h3>
            <p>00:00</p>
          </div>

          <div className="stat">
            <h3>Average Score</h3>
            <p>92%</p>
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