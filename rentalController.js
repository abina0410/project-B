
const Rental = require("../models/Rental");

exports.requestRental = async (req, res) => {
  try {
    const rental = await Rental.create({
      userId: req.user.id,
      bookId: req.body.bookId
    });
    res.json(rental);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getMyRentals = async (req, res) => {
  const rentals = await Rental.find({ userId: req.user.id }).populate("bookId");
  res.json(rentals);
};