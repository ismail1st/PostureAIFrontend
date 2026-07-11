import Webcam from "react-webcam";
import { useEffect, useRef } from "react";
import { loadPoseDetector } from "../utils/poseDetector";

import {
  DrawingUtils,
  PoseLandmarker,
} from "@mediapipe/tasks-vision";

function Camera() {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    let animationId;

    async function runPoseDetection() {
      const detector = await loadPoseDetector();

      const detect = () => {
        const video = webcamRef.current?.video;
        const canvas = canvasRef.current;

        if (
          video &&
          canvas &&
          video.readyState === 4
        ) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;

          const ctx = canvas.getContext("2d");

          const drawingUtils = new DrawingUtils(ctx);

          const results = detector.detectForVideo(
            video,
            performance.now()
          );

          ctx.clearRect(0, 0, canvas.width, canvas.height);

          if (results.landmarks.length > 0) {
            for (const landmarks of results.landmarks) {
              drawingUtils.drawLandmarks(landmarks, {
                radius: 4,
              });

              drawingUtils.drawConnectors(
                landmarks,
                PoseLandmarker.POSE_CONNECTIONS
              );
            }
          }
        }

        animationId = requestAnimationFrame(detect);
      };

      detect();
    }

    runPoseDetection();

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="camera-section">
      <Webcam
        ref={webcamRef}
        mirrored
        audio={false}
        className="camera"
      />

      <canvas
        ref={canvasRef}
        className="overlay"
      />
    </div>
  );
}

export default Camera;