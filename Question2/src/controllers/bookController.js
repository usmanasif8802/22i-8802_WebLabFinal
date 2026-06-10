const Book = require('../models/Book');

// @desc    Search / list all books
// @route   GET /api/books
// @access  Private (All authenticated users)
const getBooks = async (req, res, next) => {
  try {
    const { title, author, isbn, category, search } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { isbn: { $regex: search, $options: 'i' } },
      ];
    } else {
      if (title) filter.title = { $regex: title, $options: 'i' };
      if (author) filter.author = { $regex: author, $options: 'i' };
      if (isbn) filter.isbn = { $regex: isbn, $options: 'i' };
      if (category) filter.category = { $regex: category, $options: 'i' };
    }

    const books = await Book.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getBooks };
