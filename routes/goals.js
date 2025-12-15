const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Goal = require('../models/Goal');
const auth = require('../middleware/auth');

// @route   GET /api/goals
// @desc    Get all goals for user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const goals = await Goal.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(goals);
  } catch (error) {
    console.error('Get goals error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching goals' 
    });
  }
});

// @route   GET /api/goals/:id
// @desc    Get single goal
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const goal = await Goal.findOne({ 
      _id: req.params.id, 
      userId: req.user.id 
    });

    if (!goal) {
      return res.status(404).json({ 
        success: false, 
        message: 'Goal not found' 
      });
    }

    res.json(goal);
  } catch (error) {
    console.error('Get goal error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching goal' 
    });
  }
});

// @route   POST /api/goals
// @desc    Create new goal
// @access  Private
router.post('/', [
  auth,
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 200 }),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 1000 }),
  body('category').isIn(['Programming', 'Design', 'Business', 'Languages', 'Music', 'Fitness', 'Other']),
  body('targetDate').isISO8601().withMessage('Valid target date is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { title, description, category, status, targetDate, milestones } = req.body;

    const goal = await Goal.create({
      userId: req.user.id,
      title,
      description,
      category,
      status: status || 'in-progress',
      targetDate,
      milestones: milestones || []
    });

    res.status(201).json(goal);
  } catch (error) {
    console.error('Create goal error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error creating goal' 
    });
  }
});

// @route   PUT /api/goals/:id
// @desc    Update goal
// @access  Private
router.put('/:id', [
  auth,
  body('title').optional().trim().isLength({ max: 200 }),
  body('description').optional().trim().isLength({ max: 1000 }),
  body('category').optional().isIn(['Programming', 'Design', 'Business', 'Languages', 'Music', 'Fitness', 'Other']),
  body('status').optional().isIn(['not-started', 'in-progress', 'completed', 'on-hold']),
  body('targetDate').optional().isISO8601()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!goal) {
      return res.status(404).json({ 
        success: false, 
        message: 'Goal not found' 
      });
    }

    res.json(goal);
  } catch (error) {
    console.error('Update goal error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error updating goal' 
    });
  }
});

// @route   DELETE /api/goals/:id
// @desc    Delete goal
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({ 
      _id: req.params.id, 
      userId: req.user.id 
    });

    if (!goal) {
      return res.status(404).json({ 
        success: false, 
        message: 'Goal not found' 
      });
    }

    res.json({ 
      success: true, 
      message: 'Goal deleted successfully' 
    });
  } catch (error) {
    console.error('Delete goal error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting goal' 
    });
  }
});

// @route   PATCH /api/goals/:goalId/milestones/:milestoneId/toggle
// @desc    Toggle milestone completion
// @access  Private
router.patch('/:goalId/milestones/:milestoneId/toggle', auth, async (req, res) => {
  try {
    const goal = await Goal.findOne({ 
      _id: req.params.goalId, 
      userId: req.user.id 
    });

    if (!goal) {
      return res.status(404).json({ 
        success: false, 
        message: 'Goal not found' 
      });
    }

    const milestone = goal.milestones.id(req.params.milestoneId);

    if (!milestone) {
      return res.status(404).json({ 
        success: false, 
        message: 'Milestone not found' 
      });
    }

    milestone.completed = !milestone.completed;
    milestone.completedAt = milestone.completed ? new Date() : null;

    await goal.save();

    res.json(goal);
  } catch (error) {
    console.error('Toggle milestone error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error toggling milestone' 
    });
  }
});

module.exports = router;