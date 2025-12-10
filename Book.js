
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  year: Number,
  genre: String,
  isbn: String,
  image:String,
  status: { type: String, default: "available" }
});

module.exports = mongoose.model("Book", bookSchema);