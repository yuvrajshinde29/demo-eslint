/* global process */
const expressAsyncHandler = require("express-async-handler");
const User = require("../Models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Joi = require("joi");

//user : POST : /api/user/
exports.createUser = expressAsyncHandler(async (req, res) => {
  const userSchema = Joi.object({
    name: Joi.string().min(2).max(30).required().messages({
      "string.empty": "name can not empty",
    }),
    email: Joi.string().email().required(),
    password: Joi.string()
      .min(6)
      .max(30)
      .pattern(/^[a-zA-Z0-9]{6,30}$/)
      .required(),
    isAdmin: Joi.boolean(),
  }).required();

  const { value, error } = userSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const { name, email, password, isAdmin } = value;

  const user = await User.findOne({ where: { email } });
  if (user)
    return res
      .status(409)
      .json({ error: "User already exist with this email" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
    isAdmin,
  });
  if (!newUser) return res.status(500).json({ error: "Something went wrong" });

  res.status(201).json(newUser);
});

exports.userLogin = expressAsyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) res.status(400).json({ error: "invalid input" });

  const user = await User.findOne({ where: { email } });
  if (!user) res.status(400).json({ error: "invalid user" });

  const isMatchPassword = await bcrypt.compare(password, user.password);
  if (!isMatchPassword) res.json({ error: "invalid password" });

  //jwt
  const token = jwt.sign(
    { id: user.id, email: user.email, isAdmin: user?.isAdmin },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    }
  );
  res.header("Authorization", "Bearer " + token);
  res.status(200).json({ token, user, msg: "login successfull..." });
});
