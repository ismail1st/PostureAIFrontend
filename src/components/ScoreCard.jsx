function ScoreCard({ posture }) {
  return (
    <div className="score-card">

      <div className="status">
        {posture.score >= 80 ? "🟢" : posture.score >= 60 ? "🟡" : "🔴"}{" "}
        {posture.status}
      </div>

      <div className="score">
        <h3>Posture Score</h3>
        <h1>{posture.score}</h1>
        <span>/100</span>
      </div>

      <div className="analysis">

        <div className="row">
          <span>🧠 Neck</span>
          <strong>{posture.neck}</strong>
        </div>

        <div className="row">
          <span>💪 Shoulders</span>
          <strong>{posture.shoulders}</strong>
        </div>

        <div className="row">
          <span>🦴 Spine</span>
          <strong>{posture.spine}</strong>
        </div>

        <div className="row">
          <span>👀 Head Alignment</span>
          <strong>
            {posture.neck === "Forward"
              ? "Off Center"
              : "Centered"}
          </strong>
        </div>

      </div>

      <div className="tip">
        <h3>💡 AI Recommendation</h3>
        <p>{posture.recommendation}</p>
      </div>

    </div>
  );
}

export default ScoreCard;