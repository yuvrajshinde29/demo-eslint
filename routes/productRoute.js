const express = require("express");
const { createProduct, getProduct, getProducts, deleteProduct, updateProduct } = require("../controllers/productController");
const productRouter = express.Router();

productRouter.route('/').post(createProduct).get(getProducts)
productRouter.route('/:id').post(createProduct).get(getProduct).delete(deleteProduct).put(updateProduct)

module.exports = productRouter;



//get: /api/product
//get: /api/product/:id
//post: /api/product
//put: /api/product/:id
//delete: /api/product/:id