import express from 'express';
import {
  getActionSteps,
  createActionStep,
  updateActionStep,
} from '../controllers/actionStepController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getActionSteps)
  .post(createActionStep);

router.route('/:id')
  .patch(updateActionStep);

export default router;
