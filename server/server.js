
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";

import User from "./models/User.js";
import Task from "./models/Task.js";
import Goal from "./models/Goal.js";
import Reminder from "./models/Reminder.js";
import Meeting from "./models/Meeting.js";
import Message from "./models/Message.js";



dotenv.config();
const app = express();
app.use(cors({
  origin: "http://localhost:5173",   // frontend URL
  credentials: true                  // allow cookies/authorization headers
}));
app.use(express.json());

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ Mongo error:", err));

// Auth middleware
const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};
// Auth routes
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    res.json(user);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Wrong password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ ok: true, token, user });
  } catch (err) { res.status(500).json({ message: err.message }); }
});
// ================= User Profile =================
app.get("/api/users/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put("/api/users/me", auth, async (req, res) => {
  try {
    const { name, email, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { name, email, avatar },
      { new: true }
    ).select("-password");
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.post("/api/users/change-password", auth, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(oldPassword, user.password);
    if (!match) return res.status(401).json({ message: "Old password incorrect" });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ ok: true, message: "Password updated" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// ================= Tasks =================
app.get("/api/tasks", auth, async (req, res) => {
  res.json(await Task.find({ userId: req.userId }));
});

app.post("/api/tasks", auth, async (req, res) => {
  res.json(await Task.create({ ...req.body, userId: req.userId }));
});

app.put("/api/tasks/:id", auth, async (req, res) => {
  res.json(await Task.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

app.delete("/api/tasks/:id", auth, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// ================= Goals =================
app.get("/api/goals", auth, async (req, res) => {
  res.json(await Goal.find({ userId: req.userId }));
});

app.post("/api/goals", auth, async (req, res) => {
  res.json(await Goal.create({ ...req.body, userId: req.userId }));
});

// ================= Reminders =================
app.get("/api/reminders", auth, async (req, res) => {
  try {
    const reminders = await Reminder.find({ userId: req.userId }).sort({ date: 1 });
    res.json(reminders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reminders" });
  }
});

app.post("/api/reminders", auth, async (req, res) => {
  try {
    if (!req.body.name || !req.body.date) {
      return res.status(400).json({ error: "Name and Date are required" });
    }
    const reminder = await Reminder.create({ ...req.body, userId: req.userId });
    res.status(201).json(reminder);
  } catch (err) {
    res.status(500).json({ error: "Failed to add reminder" });
  }
});
// ================= Meetings =================
app.get("/api/meetings", auth, async (req, res) => {
  res.json(await Meeting.find({ userId: req.userId }));
});

app.post("/api/meetings", auth, async (req, res) => {
  res.json(await Meeting.create({ ...req.body, userId: req.userId }));
});

// ================= Dashboard Stats =================
app.get("/api/dashboard/stats", auth, async (req, res) => {
  const tasks = await Task.find({ userId: req.userId });
  const stats = {
    completed: tasks.filter(t => t.status === "completed").length,
    inProgress: tasks.filter(t => t.status === "in-progress").length,
    closed: tasks.filter(t => t.status === "closed").length,
    newTask: tasks.filter(t => t.status === "pending").length,
  };
  res.json(stats);
});

// ================= Messaging =================

// Get all users (except self)
app.get("/api/users", auth, async (req,res) => {
  const users = await User.find({ _id: { $ne: req.userId } }).select("-password");
  res.json(users);
});

// Get conversation with a user
app.get("/api/messages/:userId", auth, async (req,res) => {
  const messages = await Message.find({
    $or: [
      { from: req.userId, to: req.params.userId },
      { from: req.params.userId, to: req.userId }
    ]
  }).sort({ createdAt: 1 });
  res.json(messages);
});

// Send message
app.post("/api/messages", auth, async (req,res) => {
  const msg = await Message.create({
    from: req.userId,
    to: req.body.to,
    content: req.body.content
  });
  res.json(msg);
});


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on ${PORT}`));
