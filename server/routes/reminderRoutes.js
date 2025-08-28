import express from "express";
import Reminder from "../models/Reminder.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// ✅ Get all reminders for logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const reminders = await Reminder.find({ owner: req.user._id }).sort({ date: 1 });
    res.json(reminders);
  } catch (err) {
    res.status(500).json({ error: "Server error fetching reminders" });
  }
});

// ✅ Add a new reminder
router.post("/", authMiddleware, async (req, res) => {
  try {
    const reminder = new Reminder({
      ...req.body,
      owner: req.user._id
    });
    await reminder.save();
    res.status(201).json(reminder);
  } catch (err) {
    res.status(400).json({ error: "Error creating reminder" });
  }
});

// ✅ Delete reminder
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Reminder.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    res.json({ message: "Reminder deleted" });
  } catch (err) {
    res.status(400).json({ error: "Error deleting reminder" });
  }
});

export default router;
