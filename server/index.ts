import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

import userRoutes from './routes/userRoutes.js';
import challengeRoutes from './routes/challengeRoutes.js';
import attemptRoutes from './routes/attemptRoutes.js';
import leaderboardRoutes from './routes/leaderboardRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Learn2Earn API is running' });
});

app.use('/api/users', userRoutes);
app.use('/api/challenges', challengeRoutes);
app.use('/api/attempts', attemptRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(Server running on port );
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};

startServer();
