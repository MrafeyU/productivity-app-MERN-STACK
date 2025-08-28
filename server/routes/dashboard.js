import express from "express";
import Task from "../models/Task.js";
import Goal from "../models/Goal.js";
import Reminder from "../models/Reminder.js";
import Meeting from "../models/Meeting.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Fetch all dashboard data
router.get("/", authMiddleware, async (req, res) => {
  try {
    const tasks = await Task.find({ owner: req.user._id });
    const goals = await Goal.find({ owner: req.user._id });
    const reminders = await Reminder.find({ owner: req.user._id });
    const meetings = await Meeting.find({ owner: req.user._id });

    res.json({ tasks, goals, reminders, meetings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching dashboard data" });
  }
});

export default router;
