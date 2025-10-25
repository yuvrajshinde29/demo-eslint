const expressAsyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const User = require("../Models/User");

exports.userLogin = expressAsyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) res.status(400).json({ error: "invalid input" });

  const user = await User.findOne({ where: {email} });
  if (!user) res.status(400).json({ error: "invalid user" });
  const isMatchPassword = await bcrypt.compare(password, user.password);
  if (!isMatchPassword) res.json({ error: "invalid password" });

  res.status(200).json({ user, msg: "login successfull..." });
});
