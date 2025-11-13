const express = require("express");
const { authMiddleware } = require("../middlewares/authMiddleware");
const { adminMiddleware } = require("../middlewares/adminMiddleware");
const authRouter = express.Router();

const { getUserInfo } = require("../controllers/auth");

authRouter.route("/").get(authMiddleware, adminMiddleware, getUserInfo);

module.exports = authRouter;
