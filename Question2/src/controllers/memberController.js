const User = require('../models/User');

// @desc    View all members
// @route   GET /api/members
// @access  Private (Librarian, Admin)
const getAllMembers = async (req, res, next) => {
  try {
    const members = await User.find({ role: 'member' })
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: members.length,
      data: members,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Suspend or activate a member
// @route   PATCH /api/members/:id/status
// @access  Private (Admin only)
const updateMemberStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['active', 'suspended'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be either 'active' or 'suspended'.",
      });
    }

    const member = await User.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found.',
      });
    }

    if (member.role !== 'member') {
      return res.status(400).json({
        success: false,
        message: 'Status can only be updated for members.',
      });
    }

    member.status = status;
    await member.save();

    res.status(200).json({
      success: true,
      message: `Member ${status === 'active' ? 'activated' : 'suspended'} successfully.`,
      data: {
        id: member._id,
        name: member.name,
        email: member.email,
        role: member.role,
        status: member.status,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllMembers, updateMemberStatus };
