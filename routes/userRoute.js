const express = require('express');
const { createUser, userLogin } = require('../controllers/userController');
const userRouter = express.Router();

userRouter.route('/').post(createUser)
userRouter.route('/login').post(userLogin)

module.exports = userRouter;