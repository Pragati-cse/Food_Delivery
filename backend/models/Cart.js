const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Cart",
  new mongoose.Schema({
    user: String,
    items: [
      {
        foodId: String,
        name: String,
        price: Number,
        quantity: Number
      }
    ],
    total: Number
  })
);