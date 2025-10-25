const asyncHandler = require("express-async-handler");
const Category = require("../Models/Category");
const Product = require("../Models/Product");
//get: /api/product
exports.getProducts = asyncHandler(async (req, res) => {
  let products = await Product.findAll({
    include: {
      model: Category,
      as:'category',
      attributes: ["name"],
    },
    
  });
  if (!products) return res.status(404).json({ error: "Product not found" });
  res.status(200).json(products);
});

//get: /api/product/:id
exports.getProduct = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).json({ error: "Product id is required" });

  const product = await Product.findAll({
    where: { id },
    // paranoid:false,
    include: {
      model: Category,
      as:'category',
      attributes: ["name"],
    },
  });
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.status(200).json(product);
});

//post: /api/product
exports.createProduct = asyncHandler(async (req, res) => {
  const { name, quantity, price, categoryId } = req.body;
  if (!name?.trim() || !quantity || !price || !categoryId)
    return res.status(400).json({ message: "All fields are required." });

  const category = await Category.findByPk(categoryId);
  if (!category) return res.status(404).json({ error: "category not found" });
  //check if product already exist
  const product = await category.createProduct({ name, quantity, price });

  if (!product) return res.status(400).json({ error: "Product Not added." });

  res.status(201).json(product);
});

//put: /api/product/:id
exports.updateProduct = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).json({ error: "Product id is required" });

  const { name, quantity, price, categoryId } = req.body;
  if (!name?.trim() || !quantity || !price || !categoryId)
    return res.status(400).json({ message: "All fields are required." });

  let category = await Category.findByPk(categoryId)
  if(!category) return res.status(400).json({error:'category not exist'})

  let [affectedCount,affectedRows] = await Product.update(
    { name, quantity, price, categoryId },
    { where: { id },returning:true },
    
  );

  if (!affectedCount)
    return res
      .status(400)
      .json({ success: false, message: "unable to product updated " });
  res
    .status(200)
    .json({ success: true, message: "product updated successfully" ,affectedRows});
});

//delete: /api/product/:id
exports.deleteProduct = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).json({ error: "Product id is required" });

  let count = await Product.destroy({ where: { id } });
  if (!count)
    return res
      .status(200)
      .json({ success: false, message: `${count} Product deleted` });

  res.status(200).json({ success: true, message: `${count} Product deleted` });
});
