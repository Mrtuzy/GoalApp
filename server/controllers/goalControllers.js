import asyncHandler from 'express-async-handler'
import Goal from '../models/goalModel.js';


const getGoals = asyncHandler(async (req, res) => {
  const goals = await Goal.find({ user: req.user.id });
  res.json(goals);
});

const createGoal = asyncHandler(async (req, res) => {
  const { text } = req.body;
  if (!text) {
    res.status(400);
    throw new Error('Text is required');
  }
  const goal = await Goal.create({ text , user: req.user.id });//ES6 shorthand notation it is equivalent to { text: text }
  res.status(201).json(goal);
});

const updateGoal = asyncHandler(async (req, res) => {

  const goal = await Goal.findById(req.params.id);
  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  // Check for user
  if (!req.user) {
    res.status(401)
    throw new Error('User not found')
  }

  // Make sure the logged in user matches the goal user
  if (goal.user.toString() !== req.user.id) {
    res.status(401)
    throw new Error('User not authorized')
  }


  const updatedGoal = await Goal.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedGoal);
});

const deleteGoal = asyncHandler(async (req, res) => {
  
  const goal = await Goal.findById(req.params.id);
  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  // Check for user
  if (!req.user) {
    res.status(401)
    throw new Error('User not found')
  }

  // Make sure the logged in user matches the goal user
  if (goal.user.toString() !== req.user.id) {
    res.status(401)
    throw new Error('User not authorized')
  }

  const deletedGoal = await Goal.findByIdAndDelete(req.params.id);
  res.json({ message: 'Goal deleted successfully' });
});

export { getGoals, createGoal, updateGoal, deleteGoal };
