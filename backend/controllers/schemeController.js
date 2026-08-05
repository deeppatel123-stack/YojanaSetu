import Scheme from '../models/Scheme.js';
import { studentSchemes, farmerSchemes } from '../seedData.js';

// @desc    Get all schemes (optional role filter)
// @route   GET /api/schemes
// @access  Public / Private
export const getSchemes = async (req, res) => {
  try {
    const { role } = req.query;
    let query = {};
    if (role === 'student') {
      query.targetGroup = { $in: ['student', 'all'] };
    } else if (role === 'farmer') {
      query.targetGroup = { $in: ['farmer', 'all'] };
    }
    const schemes = await Scheme.find(query).sort({ createdAt: -1 });
    res.json({ success: true, schemes });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching schemes' });
  }
};

// @desc    Create new scheme
// @route   POST /api/schemes
// @access  Private/Admin
export const createScheme = async (req, res) => {
  try {
    const {
      name,
      category,
      targetGroup,
      description,
      benefits,
      relevanceScore,
      status,
      reason,
      conditionalNote,
      requiredDocuments,
    } = req.body;

    const schemeId = `s_${Date.now()}`;
    const scheme = await Scheme.create({
      schemeId,
      name,
      category,
      targetGroup,
      description,
      benefits,
      relevanceScore: relevanceScore || 85,
      status: status || 'eligible',
      reason: reason || '',
      conditionalNote: conditionalNote || '',
      requiredDocuments: requiredDocuments || [],
    });

    res.status(201).json({ success: true, scheme });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error creating scheme' });
  }
};

// @desc    Update existing scheme
// @route   PUT /api/schemes/:id
// @access  Private/Admin
export const updateScheme = async (req, res) => {
  try {
    const { id } = req.params;
    let scheme = await Scheme.findOne({ $or: [{ _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }, { schemeId: id }] });

    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }

    Object.assign(scheme, req.body);
    await scheme.save();

    res.json({ success: true, scheme });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error updating scheme' });
  }
};

// @desc    Delete scheme
// @route   DELETE /api/schemes/:id
// @access  Private/Admin
export const deleteScheme = async (req, res) => {
  try {
    const { id } = req.params;
    const scheme = await Scheme.findOneAndDelete({
      $or: [{ _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }, { schemeId: id }],
    });

    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }

    res.json({ success: true, message: 'Scheme deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error deleting scheme' });
  }
};

// @desc    Reset schemes to default seed list
// @route   POST /api/schemes/reset
// @access  Private/Admin
export const resetSchemes = async (req, res) => {
  try {
    await Scheme.deleteMany({});
    const seedData = [...studentSchemes, ...farmerSchemes];
    await Scheme.insertMany(seedData);
    const schemes = await Scheme.find({});
    res.json({ success: true, schemes });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error resetting schemes' });
  }
};
