import { Request, Response } from 'express';
import { Attempt } from '../models/Attempt.js';

export const submitAttempt = async (req: Request, res: Response) => {
  try {
    const { userId, challengeId, answers, score, percentage, xpEarned, xlmReward } = req.body;
    
    if (!userId || !challengeId || score === undefined) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const attempt = new Attempt({
      userId,
      challengeId,
      answers,
      score,
      percentage,
      xpEarned,
      xlmReward,
      status: 'completed'
    });
    
    await attempt.save();
    res.status(201).json({ success: true, data: attempt });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const getAttemptById = async (req: Request, res: Response) => {
  try {
    const attempt = await Attempt.findById(req.params.id);
    if (!attempt) {
      return res.status(404).json({ success: false, message: 'Attempt not found' });
    }
    res.json({ success: true, data: attempt });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
