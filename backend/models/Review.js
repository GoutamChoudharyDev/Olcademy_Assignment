const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product", // references Product model
    required: true,
  },
  user: {
    type: String,
    required: true,
  },
  comment: {   // use lowercase "comment" (better consistency with frontend)
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: true,
  },
});

module.exports = mongoose.model("Review", reviewSchema);
