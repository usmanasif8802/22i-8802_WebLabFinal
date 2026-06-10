const Borrow = require('../models/Borrow');
const Book = require('../models/Book');

const BORROW_DAYS = 14;

// Helper: update overdue status
const markOverdueRecords = async (filter = {}) => {
  const now = new Date();
  await Borrow.updateMany(
    { ...filter, status: 'active', dueDate: { $lt: now } },
    { status: 'overdue' }
  );
};

// @desc    Borrow a book
// @route   POST /api/borrow
// @access  Private (Member only)
const borrowBook = async (req, res, next) => {
  try {
    const { bookId } = req.body;

    if (req.user.status === 'suspended') {
      return res.status(403).json({
        success: false,
        message: 'Your account is suspended. You cannot borrow books.',
      });
    }

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found.',
      });
    }

    if (book.availableCopies <= 0) {
      return res.status(400).json({
        success: false,
        message: 'No copies of this book are currently available.',
      });
    }

    // Check if member already has this book borrowed
    const existingBorrow = await Borrow.findOne({
      user: req.user._id,
      book: bookId,
      status: { $in: ['active', 'overdue'] },
    });

    if (existingBorrow) {
      return res.status(400).json({
        success: false,
        message: 'You have already borrowed this book.',
      });
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + BORROW_DAYS);

    const borrow = await Borrow.create({
      user: req.user._id,
      book: bookId,
      dueDate,
    });

    book.availableCopies -= 1;
    await book.save();

    const populatedBorrow = await Borrow.findById(borrow._id)
      .populate('book', 'title author isbn')
      .populate('user', 'name email');

    res.status(201).json({
      success: true,
      message: 'Book borrowed successfully.',
      data: populatedBorrow,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    View borrow history
// @route   GET /api/borrow
// @access  Private (Member - own history, Librarian - all history)
const getBorrowHistory = async (req, res, next) => {
  try {
    await markOverdueRecords();

    let filter = {};

    if (req.user.role === 'member') {
      filter.user = req.user._id;
    } else if (req.user.role === 'librarian') {
      // Librarian can view all borrow history
      if (req.query.userId) {
        filter.user = req.query.userId;
      }
    } else {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to view borrow history.',
      });
    }

    const borrows = await Borrow.find(filter)
      .populate('book', 'title author isbn category')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: borrows.length,
      data: borrows,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Return a borrowed book
// @route   PATCH /api/borrow/:id/return
// @access  Private (Member, Librarian)
const returnBook = async (req, res, next) => {
  try {
    const borrow = await Borrow.findById(req.params.id);

    if (!borrow) {
      return res.status(404).json({
        success: false,
        message: 'Borrow record not found.',
      });
    }

    // Members can only return their own books
    if (
      req.user.role === 'member' &&
      borrow.user.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'You can only return your own borrowed books.',
      });
    }

    if (borrow.status === 'returned') {
      return res.status(400).json({
        success: false,
        message: 'This book has already been returned.',
      });
    }

    borrow.status = 'returned';
    borrow.returnDate = new Date();
    await borrow.save();

    const book = await Book.findById(borrow.book);
    if (book) {
      book.availableCopies += 1;
      await book.save();
    }

    const populatedBorrow = await Borrow.findById(borrow._id)
      .populate('book', 'title author isbn')
      .populate('user', 'name email');

    res.status(200).json({
      success: true,
      message: 'Book returned successfully.',
      data: populatedBorrow,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Renew borrowing period
// @route   PATCH /api/borrow/:id/renew
// @access  Private (Member only)
const renewBorrow = async (req, res, next) => {
  try {
    const borrow = await Borrow.findById(req.params.id);

    if (!borrow) {
      return res.status(404).json({
        success: false,
        message: 'Borrow record not found.',
      });
    }

    if (borrow.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You can only renew your own borrowed books.',
      });
    }

    if (borrow.status === 'returned') {
      return res.status(400).json({
        success: false,
        message: 'Cannot renew a returned book.',
      });
    }

    if (borrow.renewCount >= 2) {
      return res.status(400).json({
        success: false,
        message: 'Maximum renewal limit (2) reached for this borrowing.',
      });
    }

    const newDueDate = new Date(borrow.dueDate);
    newDueDate.setDate(newDueDate.getDate() + BORROW_DAYS);

    borrow.dueDate = newDueDate;
    borrow.renewCount += 1;
    borrow.status = 'active';
    await borrow.save();

    const populatedBorrow = await Borrow.findById(borrow._id)
      .populate('book', 'title author isbn')
      .populate('user', 'name email');

    res.status(200).json({
      success: true,
      message: 'Borrowing renewed successfully.',
      data: populatedBorrow,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    View all overdue borrowings
// @route   GET /api/borrow/overdue
// @access  Private (Librarian only)
const getOverdueBorrowings = async (req, res, next) => {
  try {
    await markOverdueRecords();

    const overdueBorrows = await Borrow.find({ status: 'overdue' })
      .populate('book', 'title author isbn')
      .populate('user', 'name email')
      .sort({ dueDate: 1 });

    res.status(200).json({
      success: true,
      count: overdueBorrows.length,
      data: overdueBorrows,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  borrowBook,
  getBorrowHistory,
  returnBook,
  renewBorrow,
  getOverdueBorrowings,
};
