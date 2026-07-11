function ScoreCard() {
  return (
    <div className="score-card">
      <div className="status">
        🟢 Good Posture
      </div>

      <div className="score">
        <h3>Posture Score</h3>
        <h1>92</h1>
        <span>/100</span>
      </div>

      <div className="analysis">
        <div className="row">
          <span>🧠 Neck</span>
          <strong>Excellent</strong>
        </div>

        <div className="row">
          <span>💪 Shoulders</span>
          <strong>Slight Forward</strong>
        </div>

        <div className="row">
          <span>🦴 Spine</span>
          <strong>Good</strong>
        </div>

        <div className="row">
          <span>👀 Head Alignment</span>
          <strong>Centered</strong>
        </div>
      </div>

      <div className="tip">
        <h3>💡 AI Recommendation</h3>
        <p>
          Keep your shoulders relaxed and lift your chin slightly.
          Maintain this posture for the best ergonomic position.
        </p>
      </div>
    </div>
  );
}

export default ScoreCard;