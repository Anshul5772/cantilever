import express from 'express';
import {
    getNearbyUsers,
    getUser,
    searchUsers
} from '../controllers/user.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/nearby', authenticateToken, getNearbyUsers);
router.get('/search', authenticateToken, searchUsers);
router.get('/:id', authenticateToken, getUser);

export default router;
