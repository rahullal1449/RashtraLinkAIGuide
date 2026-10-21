import { Router } from 'express';
import {
  getQuizzes,
  getQuizById,
  submitQuiz,
  getFlashcardDecks,
  getFlashcardsByDeck,
  getUserQuizHistory,
} from '../controllers/quizController.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/quizzes', getQuizzes);
router.get('/quizzes/:id', getQuizById);
router.post('/quizzes/:id/submit', optionalAuth, submitQuiz);

router.get('/flashcards/decks', getFlashcardDecks);
router.get('/flashcards/decks/:id', getFlashcardsByDeck);

router.get('/learning/history', protect, getUserQuizHistory);

export default router;
