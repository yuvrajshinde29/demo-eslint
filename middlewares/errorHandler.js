const errorHandler = (err, req, res, next) => {
  console.log("Error : ", err);

  let statusCode = err.statusCode || 500;
  let message = err.message;

  res.status(statusCode).json({ message });
};
module.exports = errorHandler