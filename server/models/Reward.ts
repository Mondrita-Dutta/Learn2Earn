import mongoose from 'mongoose';

const rewardSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  challengeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge', required: true },
  attemptId: { type: mongoose.Schema.Types.ObjectId, ref: 'Attempt', required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
  transactionHash: { type: String }
}, { timestamps: true });

export const Reward = mongoose.model('Reward', rewardSchema);
