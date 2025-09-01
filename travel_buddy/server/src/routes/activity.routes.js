import express from 'express';
import {
    createActivity,
    getActivities,
    getActivity,
    joinActivity,
    leaveActivity,
    deleteActivity  // Add this import
} from '../controllers/activity.controller.js';
import { authenticateToken, optionalAuth } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/', authenticateToken, createActivity);
router.get('/', optionalAuth, getActivities);
router.get('/:id', optionalAuth, getActivity);
router.post('/:id/join', authenticateToken, joinActivity);
router.post('/:id/leave', authenticateToken, leaveActivity);
router.delete('/:id', authenticateToken, deleteActivity);  // Add this line

export default router;
