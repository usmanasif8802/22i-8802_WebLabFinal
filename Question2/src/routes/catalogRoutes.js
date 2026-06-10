const express = require('express');
const { body } = require('express-validator');
const { addBook, updateBook, deleteBook } = require('../controllers/catalogController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.post(
  '/',
  protect,
  authorize('librarian', 'admin'),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('author').trim().notEmpty().withMessage('Author is required'),
    body('isbn').trim().notEmpty().withMessage('ISBN is required'),
    body('totalCopies')
      .isInt({ min: 1 })
      .withMessage('Total copies must be at least 1'),
    body('category').optional().trim(),
    body('description').optional().trim(),
    body('publishedYear').optional().isInt().withMessage('Published year must be a number'),
  ],
  validate,
  addBook
);

router.patch(
  '/:id',
  protect,
  authorize('librarian', 'admin'),
  [
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('author').optional().trim().notEmpty().withMessage('Author cannot be empty'),
    body('isbn').optional().trim().notEmpty().withMessage('ISBN cannot be empty'),
    body('totalCopies')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Total copies must be a non-negative number'),
    body('category').optional().trim(),
    body('description').optional().trim(),
    body('publishedYear').optional().isInt().withMessage('Published year must be a number'),
  ],
  validate,
  updateBook
);

router.delete('/:id', protect, authorize('admin'), deleteBook);

module.exports = router;
