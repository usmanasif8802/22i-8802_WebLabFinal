const express = require('express');
const { body } = require('express-validator');
const {
  borrowBook,
  getBorrowHistory,
  returnBook,
  renewBorrow,
  getOverdueBorrowings,
} = require('../controllers/borrowController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// Overdue route must be defined before /:id routes
router.get('/overdue', protect, authorize('librarian'), getOverdueBorrowings);

router.post(
  '/',
  protect,
  authorize('member'),
  [body('bookId').notEmpty().withMessage('Book ID is required')],
  validate,
  borrowBook
);

router.get(
  '/',
  protect,
  authorize('member', 'librarian'),
  getBorrowHistory
);

router.patch(
  '/:id/return',
  protect,
  authorize('member', 'librarian'),
  returnBook
);

router.patch(
  '/:id/renew',
  protect,
  authorize('member'),
  renewBorrow
);

module.exports = router;
