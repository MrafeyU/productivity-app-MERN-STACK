/**
 * Chat Routes
 * API endpoints for AI chat functionality
 */

import express from 'express';
import jwt from 'jsonwebtoken';
import { sendMessage, getProductivityInsights, generateTaskSuggestions } from '../controllers/chatController.js';

const router = express.Router();

// Middleware to check if user is authenticated
const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

// Chat endpoints
router.post('/message', auth, sendMessage);
router.get('/insights', auth, getProductivityInsights);
router.post('/task-suggestions', auth, generateTaskSuggestions);

export default router;
