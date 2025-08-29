const express = require("express");
const Product = require("../models/Product");
const Review = require("../models/Review");

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// GET single product by ID (with reviews)
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    const reviews = await Review.find({ productId: req.params.id });
    res.json({ product, reviews });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch product details" });
  }
});

// POST a new product
router.post("/", async (req, res) => {
  try {
    const { name, price, images, description, sizes } = req.body;

    const product = new Product({ name, price, images, description, sizes });
    const savedProduct = await product.save();

    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(500).json({ error: "Failed to add product" });
  }
});

// POST a review for a product
router.post("/:id/reviews", async (req, res) => {
  try {
    const { user, comment, rating } = req.body;

    const newReview = new Review({
      productId: req.params.id,
      user,
      comment,
      rating,
    });

    await newReview.save();
    res.status(201).json(newReview);
  } catch (err) {
    res.status(500).json({ error: "Failed to add review" });
  }
});

module.exports = router;
