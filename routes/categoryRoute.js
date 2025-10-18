const express = require('express');
const { createCategory, getCategory, getCategorys, deleteCategory } = require('../controllers/categoryController');
const categoryRouter = express.Router();

categoryRouter.route('/').post(createCategory).get(getCategorys)
categoryRouter.route('/:id').get(getCategory).delete(deleteCategory)

module.exports = categoryRouter;