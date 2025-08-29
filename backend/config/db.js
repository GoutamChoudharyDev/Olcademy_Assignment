// .........DB Connection Config........
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("MongoDB Atlas Connected...");
  } catch (error) {
    console.error("DB connection error:", error.message);
  }
};

module.exports = connectDB;
