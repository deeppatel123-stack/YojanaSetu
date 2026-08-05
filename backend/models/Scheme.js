import mongoose from 'mongoose';

const requiredDocumentSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  available: { type: Boolean, default: false },
  mandatory: { type: Boolean, default: true },
});

const schemeSchema = new mongoose.Schema(
  {
    schemeId: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    targetGroup: {
      type: String,
      enum: ['student', 'farmer', 'all'],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    benefits: {
      type: String,
      required: true,
    },
    relevanceScore: {
      type: Number,
      default: 85,
    },
    status: {
      type: String,
      enum: ['eligible', 'conditional', 'not_eligible'],
      default: 'eligible',
    },
    reason: {
      type: String,
      default: '',
    },
    conditionalNote: {
      type: String,
      default: '',
    },
    requiredDocuments: [requiredDocumentSchema],
  },
  {
    timestamps: true,
  }
);

const Scheme = mongoose.model('Scheme', schemeSchema);
export default Scheme;
