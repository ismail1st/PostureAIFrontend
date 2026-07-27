export function analyzePosture(landmarks) {

  let score = 100;

  let neck = "Excellent";
  let shoulders = "Excellent";
  let spine = "Excellent";

  let issue = "None";
  let recommendation = "Excellent posture.";

  const nose = landmarks[0];

  const leftShoulder = landmarks[11];
  const rightShoulder = landmarks[12];

  // -----------------------------
  // MIDPOINTS
  // -----------------------------

  const shoulderCenter = {
    x: (leftShoulder.x + rightShoulder.x) / 2,
    y: (leftShoulder.y + rightShoulder.y) / 2,
  };

  // -----------------------------
  // FORWARD HEAD
  // -----------------------------

  const headOffset = Math.abs(
    nose.x - shoulderCenter.x
  );

  if (headOffset > 0.06) {

    neck = "Forward";

    score -= Math.min(
      (headOffset - 0.06) * 250,
      20
    );

  }

  // -----------------------------
  // UNEVEN SHOULDERS
  // -----------------------------

  const shoulderDifference = Math.abs(
    leftShoulder.y - rightShoulder.y
  );

  if (shoulderDifference > 0.045) {

    shoulders = "Uneven";

    score -= Math.min(
      (shoulderDifference - 0.045) * 500,
      15
    );

  }

  // -----------------------------
  // SLOUCHING
  // -----------------------------

  const headDrop =
    nose.y - shoulderCenter.y;

  if (headDrop > 0.18) {

    spine = "Leaning";

    score -= Math.min(
      (headDrop - 0.18) * 250,
      30
    );

  }

  // -----------------------------
  // BONUS PENALTIES
  // -----------------------------

  if (
    neck === "Forward" &&
    shoulders === "Uneven"
  ) {

    score -= 5;

  }

  if (
    shoulders === "Uneven" &&
    spine === "Leaning"
  ) {

    score -= 5;

  }

  if (
    neck === "Forward" &&
    spine === "Leaning"
  ) {

    score -= 5;

  }

  // -----------------------------
  // ISSUE PRIORITY
  // -----------------------------

  if (spine === "Leaning") {

    issue = "Slouching";

    recommendation =
      "Sit upright and lift your chest.";

  }

  else if (shoulders === "Uneven") {

    issue = "Rounded Shoulders";

    recommendation =
      "Keep both shoulders level.";

  }

  else if (neck === "Forward") {

    issue = "Forward Head";

    recommendation =
      "Bring your head back over your shoulders.";

  }

  else {

    issue = "None";

    recommendation =
      "Excellent posture. Keep it up!";

  }

  // -----------------------------
  // LIMIT SCORE
  // -----------------------------

  score = Math.round(score);

  score = Math.max(
    0,
    Math.min(score, 100)
  );

  // -----------------------------
  // STATUS
  // -----------------------------

  let status = "Excellent Posture";

  if (score < 90)
    status = "Good Posture";

  if (score < 75)
    status = "Needs Improvement";

  if (score < 55)
    status = "Bad Posture";

  if (score < 35)
    status = "Critical Posture";

  // -----------------------------
  // RETURN
  // -----------------------------

  return {

    score,

    status,

    issue,

    neck,

    shoulders,

    spine,

    recommendation,

  };

}