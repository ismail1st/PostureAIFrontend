import "./PostureAlert.css";
import PostureIllustration from "./PostureIllustration";

function PostureAlert({ posture }) {

  if (!posture || posture.issue === "None") return null;

  return (
    <div className="posture-alert">

      <div className="alert-header">

        <h2>🚨 Bad Posture Detected</h2>

        <span>{posture.status}</span>

      </div>

      <div className="alert-body">

        <div className="issue">

          <h3>Issue Detected</h3>

          <h2>{posture.issue}</h2>

        </div>

        <PostureIllustration
          issue={posture.issue}
        />

        <div className="recommendation">

          <h3>💡 AI Recommendation</h3>

          <p>{posture.recommendation}</p>

        </div>

      </div>

    </div>
  );
}

export default PostureAlert;