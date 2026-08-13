import fs from 'fs';

const userModel = \import mongoose from 'mongoose';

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

export const User = mongoose.model('User', userSchema);\;

const challengeModel = \import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true },
  explanation: { type: String, required: true },
  topic: { type: String },
  difficulty: { type: String }
});

const challengeSchema = new mongoose.Schema({
  sourceType: { type: String, enum: ['knowledge', 'personalized'], default: 'knowledge' },
  title: { type: String, required: true },
  topic: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
  questionCount: { type: Number, required: true },
  questions: [questionSchema],
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  metadata: { type: mongoose.Schema.Types.Mixed }
}, { timestamps: true });

export const Challenge = mongoose.model('Challenge', challengeSchema);\;

const attemptModel = \import mongoose from 'mongoose';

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

export const Attempt = mongoose.model('Attempt', attemptSchema);\;

const rewardModel = \import mongoose from 'mongoose';

const rewardSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  challengeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge', required: true },
  attemptId: { type: mongoose.Schema.Types.ObjectId, ref: 'Attempt', required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
  transactionHash: { type: String }
}, { timestamps: true });

export const Reward = mongoose.model('Reward', rewardSchema);\;

fs.writeFileSync('server/models/User.ts', userModel);
fs.writeFileSync('server/models/Challenge.ts', challengeModel);
fs.writeFileSync('server/models/Attempt.ts', attemptModel);
fs.writeFileSync('server/models/Reward.ts', rewardModel);
console.log('Models created successfully');
