const { DataTypes } = require("sequelize");
const sequelize = require("../config/db_config");

const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notNull: { msg: "name can not null" },
      notEmpty: { msg: "name can not empty" },
      len: {
        args: [2, 100],
        msg: "length must be between 2 to 100 character.",
      },
    },
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: { msg: "email is already registered" },
    validate: {
      notNull: { msg: "email can not empty" },
      notEmpty: { msg: "email can not empty" },
      isEmail: { msg: "invalid email format" },
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notNull: { msg: "password can not null" },
      notEmpty: { msg: "password can not empty" },
      len: {
        args: [6, 100],
        msg: "password length must be between 6 to 100 characters",
      },
    },
  },
  isAdmin: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

module.exports = User;
