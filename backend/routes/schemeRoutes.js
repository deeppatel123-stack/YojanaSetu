import express from 'express';
import {
  getSchemes,
  createScheme,
  updateScheme,
  deleteScheme,
  resetSchemes,
} from '../controllers/schemeController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getSchemes)
  .post(protect, adminOnly, createScheme);

router.post('/reset', protect, adminOnly, resetSchemes);

router.route('/:id')
  .put(protect, adminOnly, updateScheme)
  .delete(protect, adminOnly, deleteScheme);

export default router;
