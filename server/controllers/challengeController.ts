import { Request, Response } from 'express';
import { Challenge } from '../models/Challenge.js';

export const getChallenges = async (req: Request, res: Response) => {
  try {
    const challenges = await Challenge.find({ status: 'active' }).select('-questions');
    res.json({ success: true, data: challenges });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const getChallengeById = async (req: Request, res: Response) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) {
      return res.status(404).json({ success: false, message: 'Challenge not found' });
    }
    res.json({ success: true, data: challenge });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
