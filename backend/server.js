// ........imports............
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");

// Load .env file here
dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use("/api/products", productRoutes);

// Connect MongoDB Atlas
connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("Perfume Shop API running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server is running at port ${PORT}`));
