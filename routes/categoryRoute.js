const express = require('express');
const { createCategory, getCategory, getCategorys, deleteCategory } = require('../controllers/categoryController');
const { authMiddleware } = require('../middlewares/authMiddleware');
const categoryRouter = express.Router();

categoryRouter.post('/', authMiddleware, createCategory)
categoryRouter.get('/', authMiddleware, getCategorys);
categoryRouter.get('/:id', authMiddleware, getCategory);
categoryRouter.delete('/:id', authMiddleware, deleteCategory);

module.exports = categoryRouter;