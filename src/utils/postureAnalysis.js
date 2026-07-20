export function analyzePosture(landmarks) {

  let score = 100;

  let neck = "Excellent";
  let shoulders = "Excellent";
  let spine = "Excellent";

  let recommendation = "Excellent posture.";
  let issue = "None";

  const nose = landmarks[0];

  const leftShoulder = landmarks[11];
  const rightShoulder = landmarks[12];

  const leftHip = landmarks[23];
  const rightHip = landmarks[24];

  // -----------------------------
  // SHOULDER ALIGNMENT
  // -----------------------------

  const shoulderDiff = Math.abs(
    leftShoulder.y - rightShoulder.y
  );

  if (shoulderDiff > 0.015) {

    const penalty = Math.min(
      shoulderDiff * 400,
      25
    );

    score -= penalty;

    shoulders = "Uneven";
    issue = "Rounded Shoulders";

    recommendation =
      "Keep both shoulders level.";

  }

  // -----------------------------
  // HEAD POSITION
  // -----------------------------

  const shoulderCenterX =
    (leftShoulder.x + rightShoulder.x) / 2;

  const headOffset = Math.abs(
    nose.x - shoulderCenterX
  );

  if (headOffset > 0.03) {

    const penalty = Math.min(
      headOffset * 350,
      30
    );

    score -= penalty;

    neck = "Forward";
    issue = "Forward Head";

    recommendation =
      "Keep your head centered.";

  }

  // -----------------------------
  // SPINE
  // -----------------------------

  const shoulderCenterY =
    (leftShoulder.y + rightShoulder.y) / 2;

  const hipCenterY =
    (leftHip.y + rightHip.y) / 2;

  const torsoHeight =
    hipCenterY - shoulderCenterY;

  if (torsoHeight < 0.28) {

    const penalty = Math.min(
      (0.28 - torsoHeight) * 250,
      35
    );

    score -= penalty;

    spine = "Leaning";
    issue = "Slouching";

    recommendation =
      "Sit upright and straighten your back.";

  }

  // -----------------------------
  // BONUS PENALTIES
  // -----------------------------

  if (
    neck === "Forward" &&
    shoulders === "Uneven"
  ) {

    score -= 10;

  }

  if (
    spine === "Leaning" &&
    shoulders === "Uneven"
  ) {

    score -= 10;

  }

  // -----------------------------
  // LIMIT SCORE
  // -----------------------------

  score = Math.round(score);
  score = Math.max(0, Math.min(score, 100));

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