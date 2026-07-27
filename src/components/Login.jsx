import { useState } from "react";
import "./Login.css";
import postureImage from "../assets/posture.png";

function Login({ onLogin }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "1234") {
      onLogin();
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="login-container">

      {/* LEFT */}

      <div className="login-left">

        <div className="login-card">

          <h1>PostureAI</h1>

          <p>
            Sign in to begin your AI-powered posture assessment.
          </p>

          <form onSubmit={handleLogin}>

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">
              Login
            </button>

          </form>

        </div>

      </div>

      {/* RIGHT */}

      <div className="login-right">

        <div className="features">

          <div className="feature">
            <h3>🤖</h3>
            <h4>AI Detection</h4>
            <p>Live posture tracking</p>
          </div>

          <div className="feature">
            <h3>📷</h3>
            <h4>Live Camera</h4>
            <p>Real-time analysis</p>
          </div>

          <div className="feature">
            <h3>📈</h3>
            <h4>Smart Feedback</h4>
            <p>Instant recommendations</p>
          </div>

        </div>

        <img
          src={postureImage}
          alt="Proper Sitting Posture"
        />

      </div>

    </div>
  );
}

export default Login;