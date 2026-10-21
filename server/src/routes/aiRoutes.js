import { Router } from 'express';
import {
  chat,
  getConversations,
  getConversationById,
  deleteConversation,
  generateRevisionSummary,
} from '../controllers/aiController.js';
import { protect, optionalAuth } from '../middleware/auth.js';
import { aiLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/chat', aiLimiter, optionalAuth, chat);
router.get('/conversations', protect, getConversations);
router.get('/conversations/:id', protect, getConversationById);
router.delete('/conversations/:id', protect, deleteConversation);
router.post('/summary', aiLimiter, generateRevisionSummary);

export default router;
