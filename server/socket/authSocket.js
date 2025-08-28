import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const authMiddlewareSocket = async (socket, next) => {
  try {
    const token = socket.handshake.auth?.token;
    if (!token) return next();
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'devsecret');
    const user = await User.findById(payload.id).select('_id name email avatar');
    socket.user = user || null;
    next();
  } catch (e) {
    next();
  }
};
