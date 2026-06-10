const express = require('express');
const { body } = require('express-validator');
const { getAllMembers, updateMemberStatus } = require('../controllers/memberController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.get('/', protect, authorize('librarian', 'admin'), getAllMembers);

router.patch(
  '/:id/status',
  protect,
  authorize('admin'),
  [
    body('status')
      .isIn(['active', 'suspended'])
      .withMessage("Status must be 'active' or 'suspended'"),
  ],
  validate,
  updateMemberStatus
);

module.exports = router;
