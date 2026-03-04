const express = require("express");
const { createProduct, getProduct, getProducts, deleteProduct, updateProduct } = require("../controllers/productController");
const { authMiddleware } = require("../middlewares/authMiddleware");
const productRouter = express.Router();

productRouter.post('/', authMiddleware, createProduct);
productRouter.get('/', authMiddleware, getProducts);
productRouter.get('/:id', authMiddleware, getProduct);
productRouter.delete('/:id', authMiddleware, deleteProduct);
productRouter.put('/:id', authMiddleware, updateProduct);

module.exports = productRouter;



//get: /api/product
//get: /api/product/:id
//post: /api/product
//put: /api/product/:id
//delete: /api/product/:id