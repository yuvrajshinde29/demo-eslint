const Category = require("../Models/Category");
const asyncHandler = require("express-async-handler");
//method: post :/api/category
exports.createCategory = asyncHandler(async (req, res) => {
  let { name } = req.body;
  name = name.trim();
  if (!name) return res.status(400).json({ error: "Category is is required" });
  //check category is already exist
  let category = await Category.create({ name });
  res.status(201).json(category);
});

//method: get :/api/category
exports.getCategorys = asyncHandler(async (req, res) => {
  const categories = await Category.findAll();
  if (!categories)
    return res.status(404).json({ message: "No categories found" });
  res.status(200).json(categories);
});

//method: get :/api/category/:id
exports.getCategory = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).json({ error: "Category id is required" });

  const category = await Category.findAll({ where: { id } });
  if (!category) res.status(404).json({ error: "category Not found" });
  res.status(200).json(category);
});

//method: delete :/api/category:id
exports.deleteCategory = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (!id)
    return res.status(400).res.json({ error: "Category is is required" });

  let result = await Category.destroy({
    where: {
      id,
    },
  });
  if (result <= 0) return res.status(200).json({ success: false, result });
  res.status(200).json({ success: true });
});

