import Goal from "../models/Goal.js";

export const getGoals = async (req, res) => {
  const goals = await Goal.find({ userId: req.user._id });
  res.json(goals);
};

export const createGoal = async (req, res) => {
  const goal = await Goal.create({ ...req.body, userId: req.user._id });
  res.status(201).json(goal);
};

export const updateGoal = async (req, res) => {
  const { id } = req.params;
  const goal = await Goal.findOneAndUpdate({ _id: id, userId: req.user._id }, req.body, { new: true });
  res.json(goal);
};

export const deleteGoal = async (req, res) => {
  const { id } = req.params;
  await Goal.findOneAndDelete({ _id: id, userId: req.user._id });
  res.json({ success: true });
};
