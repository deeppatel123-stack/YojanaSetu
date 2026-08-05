import ActionStep from '../models/ActionStep.js';
import { defaultActionSteps } from '../seedData.js';

// @desc    Get user action steps
// @route   GET /api/action-steps
// @access  Private
export const getActionSteps = async (req, res) => {
  try {
    let steps = await ActionStep.find({ userId: req.user._id }).sort({ step: 1 });

    if (steps.length === 0) {
      // Seed default action steps based on user role
      const initialSteps = defaultActionSteps
        .filter(s => req.user.role === 'farmer' ? s.schemeId.startsWith('f') : s.schemeId.startsWith('s'))
        .map(s => ({
          ...s,
          userId: req.user._id,
        }));

      if (initialSteps.length > 0) {
        steps = await ActionStep.insertMany(initialSteps);
      }
    }

    res.json({ success: true, steps });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching action steps' });
  }
};

// @desc    Create action step
// @route   POST /api/action-steps
// @access  Private
export const createActionStep = async (req, res) => {
  try {
    const { schemeId, schemeName, step, title, description, priority, estimatedTime } = req.body;

    const actionStep = await ActionStep.create({
      userId: req.user._id,
      schemeId,
      schemeName,
      step: step || 1,
      title,
      description,
      priority: priority || 'medium',
      estimatedTime: estimatedTime || '1 hour',
      status: 'pending',
    });

    res.status(201).json({ success: true, step: actionStep });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error creating action step' });
  }
};

// @desc    Update action step (status toggle or edits)
// @route   PATCH /api/action-steps/:id
// @access  Private
export const updateActionStep = async (req, res) => {
  try {
    const step = await ActionStep.findOne({ _id: req.params.id, userId: req.user._id });

    if (!step) {
      return res.status(404).json({ message: 'Action step not found' });
    }

    Object.assign(step, req.body);
    await step.save();

    res.json({ success: true, step });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error updating action step' });
  }
};
