import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: String, required: true },
    type: { type: String, enum: ['deadline', 'follow-up', 'document'], default: 'deadline' },
    status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  },
  {
    timestamps: true,
  }
);

const Reminder = mongoose.model('Reminder', reminderSchema);
export default Reminder;
