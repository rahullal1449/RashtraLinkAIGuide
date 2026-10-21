import { Router } from 'express';
import {
  getDestinations,
  getDestinationBySlug,
  getPersonalities,
  getFestivals,
  getArticles,
  getArticleBySlug,
  globalSearch,
} from '../controllers/contentController.js';

const router = Router();

router.get('/destinations', getDestinations);
router.get('/destinations/:slug', getDestinationBySlug);
router.get('/personalities', getPersonalities);
router.get('/festivals', getFestivals);
router.get('/articles', getArticles);
router.get('/articles/:slug', getArticleBySlug);
router.get('/search', globalSearch);

export default router;
