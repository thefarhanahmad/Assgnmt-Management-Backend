const express = require("express");
const { login, getProfile, signup } = require("../controllers/authController");
const { authMiddleware } = require("../middlewares/auth");
const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/profile", authMiddleware, getProfile);

module.exports = router;
