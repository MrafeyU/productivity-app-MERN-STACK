import express from "express";
import Meeting from "../models/Meeting.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// ✅ Get all meetings for logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const meetings = await Meeting.find({ owner: req.user._id }).sort({ time: 1 });
    res.json(meetings);
  } catch (err) {
    res.status(500).json({ error: "Server error fetching meetings" });
  }
});

// ✅ Add a new meeting
router.post("/", authMiddleware, async (req, res) => {
  try {
    const meeting = new Meeting({
      ...req.body,
      owner: req.user._id
    });
    await meeting.save();
    res.status(201).json(meeting);
  } catch (err) {
    res.status(400).json({ error: "Error creating meeting" });
  }
});

// ✅ Delete meeting
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Meeting.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    res.json({ message: "Meeting deleted" });
  } catch (err) {
    res.status(400).json({ error: "Error deleting meeting" });
  }
});

export default router;
