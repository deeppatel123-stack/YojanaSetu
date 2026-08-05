import mongoose from 'mongoose';

const actionStepSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    schemeId: { type: String, required: true },
    schemeName: { type: String, required: true },
    step: { type: Number, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
    estimatedTime: { type: String, default: '1 hour' },
    status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  },
  {
    timestamps: true,
  }
);

const ActionStep = mongoose.model('ActionStep', actionStepSchema);
export default ActionStep;
