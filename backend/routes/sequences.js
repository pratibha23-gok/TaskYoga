import express from 'express';
import {
  getSequences,
  getSequenceById,
  createSequence,
  updateSequence,
  deleteSequence,
} from '../controllers/sequenceController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getSequences);
router.get('/:id', getSequenceById);

// Protected/Admin routes
router.post('/', protect, admin, createSequence);
router.put('/:id', protect, admin, updateSequence);
router.delete('/:id', protect, admin, deleteSequence);

export default router;
