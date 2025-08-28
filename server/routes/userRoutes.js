import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { getMe, updateProfile, changePassword } from '../controllers/userController.js';

const router = Router();
router.use(authMiddleware);
router.get('/me', getMe);
router.put('/me', updateProfile);
router.post('/change-password', changePassword);
export default router;
