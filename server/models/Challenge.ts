import mongoose from 'mongoose';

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

export const Challenge = mongoose.model('Challenge', challengeSchema);
