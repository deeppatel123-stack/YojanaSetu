import Profile from '../models/Profile.js';

// @desc    Get user profile
// @route   GET /api/profile
// @access  Private
export const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ userId: req.user._id });
    if (!profile) {
      profile = await Profile.create({
        userId: req.user._id,
        occupation: req.user.role === 'farmer' ? 'Farmer' : 'Student',
      });
    }
    res.json({ success: true, profile });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching profile' });
  }
};

// @desc    Update or complete user profile
// @route   PUT /api/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const updates = req.body;
    let profile = await Profile.findOne({ userId: req.user._id });

    if (!profile) {
      profile = new Profile({
        userId: req.user._id,
        ...updates,
      });
    } else {
      Object.assign(profile, updates);
    }

    await profile.save();
    res.json({ success: true, profile });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error updating profile' });
  }
};
