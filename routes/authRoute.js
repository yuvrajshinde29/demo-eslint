const express = require('express');
const { userLogin } = require('../controllers/auth');
const authRouter = express.Router();

authRouter.route('/').post(userLogin)

module.exports = authRouter;