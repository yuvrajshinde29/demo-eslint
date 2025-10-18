const { DataTypes } = require("sequelize");
const sequelize = require("../config/db_config");

const Category = sequelize.define(
  "Category",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  { paranoid: true }
);

module.exports = Category;
