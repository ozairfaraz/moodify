import { useContext, useRef, useEffect, useState } from "react";
import { SongContext } from "../../home/song.context";

export default function MusicPlayer() {
  const { song } = useContext(SongContext);
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (song?.url && audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  }, [song?.url]);

  if (!song?.url) return null;

  const togglePlay = () => {
    const audio = audioRef.current;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }

    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    setProgress(audio.currentTime);
  };

  const handleLoaded = () => {
    setDuration(audioRef.current.duration);
  };

  const seek = (e) => {
    const time = e.target.value;
    audioRef.current.currentTime = time;
    setProgress(time);
  };

  const skipForward = () => {
    audioRef.current.currentTime += 5;
  };

  const skipBackward = () => {
    audioRef.current.currentTime -= 5;
  };

  const formatTime = (time) => {
    if (!time) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? "0" + secs : secs}`;
  };

  return (
    <div className="mt-8 max-w-md mx-auto text-white rounded-2xl shadow-2xl p-5">
      
      {/* Poster */}
      {song.posterUrl && (
        <img
          src={song.posterUrl}
          alt={song.title}
          className="w-full h-44 object-cover rounded-xl mb-4"
        />
      )}

      {/* Song Info */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{song.title}</h3>
        <p className="text-sm text-zinc-400">Mood: {song.mood}</p>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center gap-2 text-xs">
        <span>{formatTime(progress)}</span>

        <input
          type="range"
          min="0"
          max={duration}
          value={progress}
          onChange={seek}
          className="flex-1 accent-pink-500"
        />

        <span>{formatTime(duration)}</span>
      </div>

      {/* Controls */}
      <div className="flex justify-center items-center gap-6 mt-4">

        <button
          onClick={skipBackward}
          className="bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded-lg"
        >
          ⏪ 5s
        </button>

        <button
          onClick={togglePlay}
          className="bg-pink-500 hover:bg-pink-600 px-5 py-2 rounded-full text-lg"
        >
          {isPlaying ? "⏸" : "▶"}
        </button>

        <button
          onClick={skipForward}
          className="bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded-lg"
        >
          5s ⏩
        </button>

      </div>

      <audio
        ref={audioRef}
        src={song.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoaded}
      />
    </div>
  );
}