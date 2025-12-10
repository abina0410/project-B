
const mongoose = require("mongoose");

const rentalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
  status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Rental", rentalSchema);