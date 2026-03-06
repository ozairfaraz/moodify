const mongoose = require("mongoose");

const songSchema = new mongoose.Schema({
  url: {
    type: String,
    required: [true, "Please provide the song url"],
  },
  posterUrl: {
    type: String,
    required: [true, "Please provide the song poster url"],
  },
  title: {
    type: String,
    required: [true, "Please provide the song title"],
  },
  mood:{
    type: String,
     required: [true, "Please provide the song mood"],
     enum:{
        values:["Happy","Sad","Surprised"]
     }
  }
});

const songModel = mongoose.model("songs", songSchema);

module.exports = songModel;
