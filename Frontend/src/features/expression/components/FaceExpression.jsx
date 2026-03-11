import { useEffect, useRef, useState } from "react";
import { init, detect } from "../utils/utils";
import { useSong } from "../../home/hooks/useSong";
import MusicPlayer from "./MusicPlayer";

export default function FaceExpression() {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const animationRef = useRef(null);
  const streamRef = useRef(null);

  const [expression, setExpression] = useState("Detecting...");

  useEffect(() => {
    init({ streamRef, videoRef, landmarkerRef });

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      if (landmarkerRef.current) {
        landmarkerRef.current.close();
      }

      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // fetch songs logic
  const { song, loading, handleFetchSong } = useSong({ mood: expression });

  return (
    <div className="flex flex-col items-center mt-10">
      <div className="p-3 bg-yellow-100 rounded-2xl border border-yellow-300 mb-6">
        <p className="mb-4 text-sm text-gray-900">
          ℹ️ Note: Make sure to allow camera access when prompted.
        </p>
      </div>
      <div>
        <p className="text-center">
          we will detect your mood and help
          <br /> you with selected songs accourding to your mood
        </p>
      </div>
      <video
        ref={videoRef}
        style={{ width: "400px", borderRadius: "12px" }}
        playsInline
      />
      <h2 className="mt-2 mb-4">{expression}</h2>
      <button
        className="bg-fuchsia-300 px-3 py-2 text-neutral-900 rounded shadow-xl border border-white/90 w-fit"
        onClick={() => detect({ landmarkerRef, videoRef, setExpression })}
      >
        Detect expression
      </button>
      {expression !== "Detecting..." && (
        <button
          onClick={() => handleFetchSong({ mood: expression })}
          disabled={loading}
          className="bg-fuchsia-300 px-3 py-2 text-neutral-900 rounded shadow-xl border border-white/90 w-fit mt-4"
        >
          {loading ? "Fetching..." : "Fetch songs"}
        </button>
      )}
      <MusicPlayer />
    </div>
  );
}
