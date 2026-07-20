import Webcam from "react-webcam";
import { useEffect, useRef } from "react";
import { loadPoseDetector } from "../utils/poseDetector";
import { analyzePosture } from "../utils/postureAnalysis";

import {
  DrawingUtils,
  PoseLandmarker,
} from "@mediapipe/tasks-vision";

function Camera({ setPosture }) {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  const detectorRef = useRef(null);
  const animationRef = useRef(null);

  const previousLandmarks = useRef(null);

  const lastVideoTime = useRef(-1);
  const lastUiUpdate = useRef(0);

  useEffect(() => {
    async function initialize() {
      detectorRef.current = await loadPoseDetector();
      detect();
    }

    function detect() {
      const video = webcamRef.current?.video;
      const canvas = canvasRef.current;

      if (!video || !canvas || !detectorRef.current) {
        animationRef.current = requestAnimationFrame(detect);
        return;
      }

      if (video.readyState < 2) {
        animationRef.current = requestAnimationFrame(detect);
        return;
      }

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d");

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (video.currentTime !== lastVideoTime.current) {
        lastVideoTime.current = video.currentTime;

        const results =
          detectorRef.current.detectForVideo(
            video,
            performance.now()
          );

        if (results.landmarks.length > 0) {

          let landmarks = results.landmarks[0];

          // ---------- LANDMARK SMOOTHING ----------

          if (previousLandmarks.current) {

            landmarks = landmarks.map((point, index) => ({

              ...point,

              x:
                previousLandmarks.current[index].x * 0.75 +
                point.x * 0.25,

              y:
                previousLandmarks.current[index].y * 0.75 +
                point.y * 0.25,

              z:
                previousLandmarks.current[index].z * 0.75 +
                point.z * 0.25,

            }));

          }

          previousLandmarks.current = landmarks;

          // ---------- DRAW ----------

          const drawingUtils = new DrawingUtils(ctx);

          drawingUtils.drawLandmarks(landmarks, {
            radius: 4,
          });

          drawingUtils.drawConnectors(
            landmarks,
            PoseLandmarker.POSE_CONNECTIONS
          );

          // ---------- ANALYSIS ----------

          if (
            performance.now() -
              lastUiUpdate.current >
            3000
          ) {

            const posture =
              analyzePosture(landmarks);

            setPosture(posture);

            lastUiUpdate.current =
              performance.now();

          }
        }
      }

      animationRef.current =
        requestAnimationFrame(detect);
    }

    initialize();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(
          animationRef.current
        );
      }
    };
  }, [setPosture]);

  return (
    <div className="camera-section">
      <Webcam
        ref={webcamRef}
        mirrored
        audio={false}
        className="camera"
        videoConstraints={{
          width: 1280,
          height: 720,
          facingMode: "user",
        }}
      />

      <canvas
        ref={canvasRef}
        className="overlay"
      />
    </div>
  );
}

export default Camera;