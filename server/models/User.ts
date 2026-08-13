import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  walletAddress: { type: String, required: true, unique: true },
  username: { type: String, required: true },
  email: { type: String },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  totalXlmEarned: { type: Number, default: 0 },
  challengesCompleted: { type: Number, default: 0 },
  accuracy: { type: Number, default: 0 }
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);
