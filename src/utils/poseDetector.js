import {
  FilesetResolver,
  PoseLandmarker,
} from "@mediapipe/tasks-vision";

let detector = null;

export async function loadPoseDetector() {

  if (detector) return detector;

  const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
  );

  detector = await PoseLandmarker.createFromOptions(
    vision,
    {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task",
      },

      runningMode: "VIDEO",

      numPoses: 1,

      minPoseDetectionConfidence: 0.5,

      minTrackingConfidence: 0.5,

      minPosePresenceConfidence: 0.5,

      outputSegmentationMasks: false,
    }
  );

  return detector;

}