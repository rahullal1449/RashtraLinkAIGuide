import { Router } from 'express';
import {
  getAllStates,
  getStateBySlug,
  getRegions,
  compareStates,
} from '../controllers/stateController.js';

const router = Router();

router.get('/', getAllStates);
router.get('/regions', getRegions);
router.get('/compare', compareStates);
router.get('/:slug', getStateBySlug);

export default router;
