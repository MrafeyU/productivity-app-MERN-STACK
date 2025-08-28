import Message from '../models/Message.js';

export const getConversations = async (req, res) => {
  // Return distinct user ids you've chatted with, simple approach
  const messages = await Message.find({ $or: [{ from: req.user._id }, { to: req.user._id }] })
    .populate('from', 'name email avatar')
    .populate('to', 'name email avatar')
    .sort({ createdAt: -1 });

  const users = new Map();
  messages.forEach(m => {
    const other = m.from._id.toString() === req.user._id.toString() ? m.to : m.from;
    if (!users.has(other._id.toString())) users.set(other._id.toString(), other);
  });

  res.json(Array.from(users.values()));
};

export const getMessagesWith = async (req, res) => {
  const { userId } = req.params;
  const msgs = await Message.find({
    $or: [
      { from: req.user._id, to: userId },
      { from: userId, to: req.user._id }
    ]
  }).sort({ createdAt: 1 });
  res.json(msgs);
};

export const sendMessage = async (req, res) => {
  const { to, content } = req.body;
  const msg = await Message.create({ from: req.user._id, to, content });
  res.status(201).json(msg);
};
