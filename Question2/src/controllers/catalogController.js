const Book = require('../models/Book');

// @desc    Add a new book
// @route   POST /api/catalog
// @access  Private (Librarian, Admin)
const addBook = async (req, res, next) => {
  try {
    const { title, author, isbn, category, description, totalCopies, publishedYear } =
      req.body;

    const existingBook = await Book.findOne({ isbn });
    if (existingBook) {
      return res.status(400).json({
        success: false,
        message: 'A book with this ISBN already exists.',
      });
    }

    const book = await Book.create({
      title,
      author,
      isbn,
      category,
      description,
      totalCopies,
      availableCopies: totalCopies,
      publishedYear,
    });

    res.status(201).json({
      success: true,
      message: 'Book added successfully.',
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update book details
// @route   PATCH /api/catalog/:id
// @access  Private (Librarian, Admin)
const updateBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found.',
      });
    }

    const { title, author, isbn, category, description, totalCopies, publishedYear } =
      req.body;

    if (title) book.title = title;
    if (author) book.author = author;
    if (isbn) book.isbn = isbn;
    if (category) book.category = category;
    if (description !== undefined) book.description = description;
    if (publishedYear) book.publishedYear = publishedYear;

    // Adjust available copies if total copies changed
    if (totalCopies !== undefined) {
      const borrowedCount = book.totalCopies - book.availableCopies;
      book.totalCopies = totalCopies;
      book.availableCopies = Math.max(0, totalCopies - borrowedCount);
    }

    await book.save();

    res.status(200).json({
      success: true,
      message: 'Book updated successfully.',
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a book
// @route   DELETE /api/catalog/:id
// @access  Private (Admin only)
const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found.',
      });
    }

    if (book.availableCopies < book.totalCopies) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete a book that is currently borrowed.',
      });
    }

    await book.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { addBook, updateBook, deleteBook };
