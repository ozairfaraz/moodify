const express = require("express");
const app = express.Router();
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

app.post("/register", authController.registerUser);
app.post("/login", authController.loginUser);

app.get("/get-me", authMiddleware.authUser, authController.getMe);
app.post("/logout", authMiddleware.authUser, authController.logoutUser);

module.exports = app;
