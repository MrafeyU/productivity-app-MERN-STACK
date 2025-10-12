
/**
 * Productivity App Server
 * MERN Stack Backend API
 * 
 * Features:
 * - User authentication (register/login)
 * - Task management
 * - Goal tracking
 * - Reminders
 * - Meetings
 * - Messaging system
 */

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";

// Import database models
import User from "./models/User.js";
import Task from "./models/Task.js";
import Goal from "./models/Goal.js";
import Reminder from "./models/Reminder.js";
import Meeting from "./models/Meeting.js";
import Message from "./models/Message.js";

// Import routes
import chatRoutes from "./routes/chatRoutes.js";

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// CORS configuration for frontend communication
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  credentials: true
}));

// Parse JSON requests
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Authentication Middleware
// Verifies JWT token and adds userId to request object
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

// ==================== ROUTES ====================

// ==================== AUTHENTICATION ROUTES ====================
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Input validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    
    // Don't send password in response
    const { password: _, ...userWithoutPassword } = user.toObject();
    res.status(201).json(userWithoutPassword);
  } catch (err) { 
    res.status(400).json({ message: err.message }); 
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Input validation
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    
    // Don't send password in response
    const { password: _, ...userWithoutPassword } = user.toObject();
    res.json({ ok: true, token, user: userWithoutPassword });
  } catch (err) { 
    res.status(500).json({ message: "Internal server error" }); 
  }
});

// ==================== USER PROFILE ROUTES ====================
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

// ==================== TASK MANAGEMENT ROUTES ====================
app.get("/api/tasks", auth, async (req, res) => {
  res.json(await Task.find({ userId: req.userId }));
});

app.post("/api/tasks", auth, async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    
    // Input validation
    if (!title) {
      return res.status(400).json({ message: "Task title is required" });
    }
    
    const task = await Task.create({ 
      title, 
      description, 
      status: status || 'pending', 
      priority: priority || 'medium',
      dueDate,
      userId: req.userId 
    });
    
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put("/api/tasks/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId }, 
      req.body, 
      { new: true }
    );
    
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete("/api/tasks/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ==================== GOAL MANAGEMENT ROUTES ====================
app.get("/api/goals", auth, async (req, res) => {
  res.json(await Goal.find({ userId: req.userId }));
});

app.post("/api/goals", auth, async (req, res) => {
  res.json(await Goal.create({ ...req.body, userId: req.userId }));
});

// ==================== REMINDER MANAGEMENT ROUTES ====================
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

// ==================== MEETING MANAGEMENT ROUTES ====================
app.get("/api/meetings", auth, async (req, res) => {
  res.json(await Meeting.find({ userId: req.userId }));
});

app.post("/api/meetings", auth, async (req, res) => {
  res.json(await Meeting.create({ ...req.body, userId: req.userId }));
});

// ==================== DASHBOARD STATISTICS ROUTES ====================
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

// ==================== MESSAGING SYSTEM ROUTES ====================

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

// ==================== AI CHAT ROUTES ====================
app.use("/api/chat", chatRoutes);

// ==================== SERVER STARTUP ====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on ${PORT}`));
