require("dotenv").config();
const connectDB = require("./config/db")
const Product = require("./models/Product")

// Your products array
const products = [
  { name: "Rose Perfume", price: 1200, images: ["/perfume1.jpg"], description: "Floral fragrance", sizes: ["50ml", "100ml"] },
  { name: "Lavender Mist", price: 1500, images: ["/perfume2.jpg"], description: "Relaxing lavender scent", sizes: ["50ml", "100ml"] },
  { name: "Classic Elegance", price: 1800, images: ["/perfume3.jpg"], description: "Elegant and timeless", sizes: ["50ml", "100ml"] },
  { name: "Ocean Breeze", price: 1900, images: ["/perfume4.jpg"], description: "Fresh and airy", sizes: ["50ml", "100ml"] },
  { name: "Mystic Oud", price: 2000, images: ["/perfume5.jpg"], description: "Mystical oud fragrance", sizes: ["50ml", "100ml"] },
];

// Seed function
const seedProducts = async () => {
  try {
    await connectDB(); // Connect to DB

    await Product.insertMany(products); // Insert products
    console.log("Products added successfully!");

    process.exit(); // Exit script
  } catch (err) {
    console.error("Error seeding products:", err);
    process.exit(1);
  }
};

seedProducts();
