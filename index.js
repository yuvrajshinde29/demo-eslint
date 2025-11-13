/* global process */

require("dotenv").config();
const express = require("express");
const sequelize = require("./config/db_config");
const Category = require("./Models/Category");
const Product = require("./Models/Product");
const categoryRouter = require("./routes/categoryRoute");
const errorHandler = require("./middlewares/errorHandler");
const productRouter = require("./routes/productRoute");
const userRouter = require("./routes/userRoute");
const authRouter = require("./routes/authRoute");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

(async () => {
  await sequelize.authenticate();
  console.log("db connected");

  Category.hasMany(Product, { foreignKey: "categoryId", as: "product" });
  Product.belongsTo(Category, { foreignKey: "categoryId", as: "category" });

  await sequelize.sync({ alter: true });
  console.log("tables created...");
  //---
  app.use((req, res, next) => {
    console.log(`${req.method} : ${req.originalUrl}`);
    next();
  });

  //-------routes----------
  app.use("/api/category", categoryRouter);
  app.use("/api/product", productRouter);
  app.use("/api/user", userRouter);
  app.use("/api/auth", authRouter);

  //Global error handler
  app.use("/api", errorHandler);

  let a;
  console.log(a);

  const port = process.env.SERVER_PORT;
  app.listen(port, (err) => {
    if (err) {
      console.log(`Error : ${err.message}
        stack : ${err.stack}`);
    }
    console.log(`server started on ${port}...`);
  });
})();

//duplicate check
