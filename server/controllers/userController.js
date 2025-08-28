import User from '../models/User.js';
import bcrypt from 'bcryptjs';

export const getMe = async (req, res) => {
  res.json(req.user);
};

export const updateProfile = async (req, res) => {
  const { name, email, avatar } = req.body;
  const user = await User.findByIdAndUpdate(req.user._id, { name, email, avatar }, { new: true }).select('-password');
  res.json(user);
};

export const changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id);
  const ok = await bcrypt.compare(oldPassword, user.password);
  if (!ok) return res.status(400).json({ message: 'Old password incorrect' });
  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();
  res.json({ success: true });
};
