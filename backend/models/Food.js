const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Food",

  new mongoose.Schema({
    name: String,

    price: Number,

    image: String,

    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant"
    }
  })
);