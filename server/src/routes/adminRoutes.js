import { Router } from 'express';
import {
  getDashboardStats,
  createState,
  updateState,
  deleteState,
  createDestination,
  updateDestination,
  deleteDestination,
  createFestival,
  updateFestival,
  deleteFestival,
  createPersonality,
  updatePersonality,
  deletePersonality,
  createArticle,
  updateArticle,
  deleteArticle,
  getCorrections,
  moderateCorrection,
  getAuditLogs,
} from '../controllers/adminController.js';
import { protect, requireRole } from '../middleware/auth.js';

const router = Router();

// Server-side strict authorization: only logged in admins
router.use(protect, requireRole('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/audit-logs', getAuditLogs);

// States CMS
router.post('/states', createState);
router.put('/states/:id', updateState);
router.delete('/states/:id', deleteState);

// Destinations CMS
router.post('/destinations', createDestination);
router.put('/destinations/:id', updateDestination);
router.delete('/destinations/:id', deleteDestination);

// Festivals CMS
router.post('/festivals', createFestival);
router.put('/festivals/:id', updateFestival);
router.delete('/festivals/:id', deleteFestival);

// Personalities CMS
router.post('/personalities', createPersonality);
router.put('/personalities/:id', updatePersonality);
router.delete('/personalities/:id', deletePersonality);

// Articles CMS
router.post('/articles', createArticle);
router.put('/articles/:id', updateArticle);
router.delete('/articles/:id', deleteArticle);

// Moderation
router.get('/corrections', getCorrections);
router.patch('/corrections/:id', moderateCorrection);

export default router;
