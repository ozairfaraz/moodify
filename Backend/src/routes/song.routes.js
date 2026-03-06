const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload.middleware");
const songController = require("../controllers/song.controller");

router.post("/add-song", upload.single("song"), songController.addSong);
router.get("/get-songs", songController.getSongs);

module.exports = router;
