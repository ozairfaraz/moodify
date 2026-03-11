import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/songs",
  withCredentials: true,
});

export async function getSongs({ mood }) {
  try {
    const response = await api.get("/get-songs?mood=" + mood);
    return response.data;
  } catch (error) {
    console.error("Error fetching songs:", error);
    throw error;
  }
}
