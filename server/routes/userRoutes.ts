import express from 'express';
import { getUserStats } from '../controllers/userController.js';

const router = express.Router();

router.get('/:id/stats', getUserStats);
router.get('/:id', getUserStats); // Same for now

export default router;
