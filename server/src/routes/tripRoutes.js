import { Router } from 'express';
import {
  createTripPlan,
  getUserTripPlans,
  getTripPlanById,
  updateTripPlan,
  deleteTripPlan,
  generateSmartItinerary,
} from '../controllers/tripController.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.post('/suggest', generateSmartItinerary);

router.post('/', protect, createTripPlan);
router.get('/', protect, getUserTripPlans);
router.get('/:id', optionalAuth, getTripPlanById);
router.patch('/:id', protect, updateTripPlan);
router.delete('/:id', protect, deleteTripPlan);

export default router;
