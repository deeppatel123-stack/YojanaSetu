import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    age: { type: Number, default: 22 },
    gender: { type: String, default: 'male' },
    state: { type: String, default: 'Maharashtra' },
    incomeRange: { type: String, default: '₹1,00,000 - ₹2,50,000' },
    occupation: { type: String, default: 'Student' },
    category: { type: String, default: 'OBC (Other Backward Classes)' },
    disability: { type: Boolean, default: false },
    education: { type: String, default: 'Graduate' },
    familyStatus: { type: String, default: 'Single' },
    currentCourse: { type: String, default: 'Undergraduate (BA/BSc/BCom)' },
    landHolding: { type: String, default: 'Marginal (Below 1 hectare)' },
    farmingType: { type: String, default: 'Crop Farming' },
  },
  {
    timestamps: true,
  }
);

const Profile = mongoose.model('Profile', profileSchema);
export default Profile;
