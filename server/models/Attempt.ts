import mongoose from 'mongoose';

const attemptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  challengeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge', required: true },
  answers: [{ type: String }],
  score: { type: Number, required: true },
  percentage: { type: Number, required: true },
  xpEarned: { type: Number, default: 0 },
  xlmReward: { type: Number, default: 0 },
  status: { type: String, enum: ['completed', 'failed', 'in-progress'], default: 'completed' },
  completedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export const Attempt = mongoose.model('Attempt', attemptSchema);
