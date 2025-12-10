const Book = require("../models/Book");
exports.addBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.json(book);

  } catch (err) {

    res.status(400).json({ error: err.message });
  }
};
exports.allBooks = async (req, res) => {
  const books = await Book.find();

  res.json(books);
};

// GET 20 random books for Home page
exports.getRandomBooks = async (req, res) => {
  try {
    const books = await Book.aggregate([
      { $sample: { size: 20 } }
    ]);

    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
	



exports.updateBookStatus = async (req, res) => {
  try {

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }

    );
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};