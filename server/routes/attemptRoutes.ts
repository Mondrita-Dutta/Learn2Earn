import express from 'express';
import { submitAttempt, getAttemptById } from '../controllers/attemptController.js';

const router = express.Router();

router.post('/', submitAttempt);
router.get('/:id', getAttemptById);

export default router;
