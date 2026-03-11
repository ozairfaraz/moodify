import { useContext } from "react";
import { SongContext } from "../song.context";
import { getSongs } from "../service/song.api";

export function useSong() {
  const { song, setSong, loading, setLoading } = useContext(SongContext);

  const handleFetchSong = async ({ mood }) => {
    setLoading(true);
    const data = await getSongs({ mood });
    console.log("Fetched songs:", data.songs.url);
    setSong(data.songs);
    setLoading(false);
  };

  return {
    song,
    loading,
    handleFetchSong,
  };
}
