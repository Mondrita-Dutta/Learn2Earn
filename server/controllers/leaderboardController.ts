import { Request, Response } from 'express';
import { User } from '../models/User.js';

export const getLeaderboard = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 50;
    const users = await User.find()
      .sort({ xp: -1 })
      .limit(limit)
      .select('username walletAddress xp level totalXlmEarned');
      
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
