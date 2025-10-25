/* global process */
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DATABASE,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    dialect: process.env.DB_DIALECT,
    host: process.env.DB_HOST,
    logging: false,
    pool: {
      min: 0,
      max: 5,
      idle: 1000,
      acquire: 3000,
    },
  }
);
module.exports = sequelize;

/* 
const sequelize = new Sequelize('database', 'username', 'password', {
  host: 'localhost',
  dialect: 
}); */
