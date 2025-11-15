const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  short: String,
  desc: String,
  price: Number,
  category: String,
  icon: String,
  color: String
}, { timestamps: true });

module.exports = mongoose.model("Service", serviceSchema);
