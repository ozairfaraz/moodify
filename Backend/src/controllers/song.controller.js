const songModel = require("../models/song.model");
const id3 = require("node-id3");
const { uploadToImageKit } = require("../services/storage.service");

async function addSong(req, res) {
  try {
    const songBuffer = req.file.buffer;
    const tags = id3.read(req.file.buffer);
    const imageBuffer = tags.image ? tags.image.imageBuffer : null;
    const title = tags.title || "Unknown Title";
    const { mood } = req.body;

    const [songFile, posterFile] = await Promise.all([
      uploadToImageKit({
        buffer: songBuffer,
        fileName: title + ".mp3",
        folder: "/moodify/songs",
      }),
      uploadToImageKit({
        buffer: imageBuffer,
        fileName: title + ".jpeg",
        folder: "/moodify/posters",
      }),
    ]);

    const song = new songModel({
      url: songFile.url,
      posterUrl: posterFile.url,
      title,
      mood,
    });

    await song.save();

    res.status(201).json({
      message: "Song added successfully",
      song,
    });
  } catch (error) {
    console.error("Error adding song:", error);
    res.status(500).json({
      message: "Failed to add song",
      error: error.message,
    });
  }
}

async function getSongs(req, res) {
  try {
    const { mood } = req.query;
    const songs = await songModel.findOne({
      mood: mood,
    });
    res.status(200).json({
      message: "Songs retrieved successfully",
      songs,
    });
  } catch (error) {
    console.error("Error retrieving songs:", error);
    res.status(500).json({
      message: "Failed to retrieve songs",
      error: error.message,
    });
  }
}

module.exports = {
  addSong,
  getSongs,
};
