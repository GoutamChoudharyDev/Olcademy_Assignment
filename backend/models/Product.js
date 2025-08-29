const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },            // Product name
  price: { type: Number, required: true },           // Product price
  images: [{ type: String }],                        // Array of image URLs
  description: { type: String },                     // Product description
  sizes: [{ type: String }]                          // Array of available sizes
}, { timestamps: true });                            // Optional: adds createdAt and updatedAt

module.exports = mongoose.model("Product", productSchema);
