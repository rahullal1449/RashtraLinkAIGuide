import { Router } from 'express';
import { submitCorrection, getMyCorrections } from '../controllers/correctionController.js';
import { optionalAuth, protect } from '../middleware/auth.js';

const router = Router();

router.post('/', optionalAuth, submitCorrection);
router.get('/mine', protect, getMyCorrections);

export default router;
