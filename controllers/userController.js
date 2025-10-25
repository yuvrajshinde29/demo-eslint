const expressAsyncHandler = require("express-async-handler");
const User = require("../Models/User");
const bcrypt = require("bcrypt");
//user : POST : /api/user/
exports.createUser = expressAsyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const user = await User.findOne({ where: { email } });
  if (user) return res.json({ error: "User already exist with this email" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({ name, email, password: hashedPassword });
  if (!newUser) return res.status(500).json({ error: "Something went wrong" });

  res.status(201).json(newUser);
});
