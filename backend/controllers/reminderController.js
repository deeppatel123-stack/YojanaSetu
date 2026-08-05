import Reminder from '../models/Reminder.js';
import { defaultReminders } from '../seedData.js';

// @desc    Get user reminders
// @route   GET /api/reminders
// @access  Private
export const getReminders = async (req, res) => {
  try {
    let reminders = await Reminder.find({ userId: req.user._id }).sort({ date: 1 });

    if (reminders.length === 0) {
      const initialReminders = defaultReminders.map(r => ({
        ...r,
        userId: req.user._id,
      }));

      if (initialReminders.length > 0) {
        reminders = await Reminder.insertMany(initialReminders);
      }
    }

    res.json({ success: true, reminders });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching reminders' });
  }
};

// @desc    Create reminder
// @route   POST /api/reminders
// @access  Private
export const createReminder = async (req, res) => {
  try {
    const { title, description, date, type } = req.body;

    const reminder = await Reminder.create({
      userId: req.user._id,
      title,
      description,
      date,
      type: type || 'deadline',
      status: 'pending',
    });

    res.status(201).json({ success: true, reminder });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error creating reminder' });
  }
};

// @desc    Update reminder
// @route   PATCH /api/reminders/:id
// @access  Private
export const updateReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findOne({ _id: req.params.id, userId: req.user._id });

    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }

    Object.assign(reminder, req.body);
    await reminder.save();

    res.json({ success: true, reminder });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error updating reminder' });
  }
};

// @desc    Delete reminder
// @route   DELETE /api/reminders/:id
// @access  Private
export const deleteReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }

    res.json({ success: true, message: 'Reminder deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error deleting reminder' });
  }
};
