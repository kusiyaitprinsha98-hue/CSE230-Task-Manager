const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const auth = require('../middleware/authMiddleware');

// Get all tasks for logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, tasks });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch tasks.', error: err.message });
  }
});

// Create new task
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;
    if (!title || !dueDate) {
      return res.status(400).json({ success: false, message: 'Title and Due Date are required.' });
    }

    const newTask = new Task({
      userId: req.user.id,
      title,
      description,
      dueDate
    });

    const savedTask = await newTask.save();
    res.status(201).json({ success: true, task: savedTask });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to create task.', error: err.message });
  }
});

// Update task (Edit text or toggle isCompleted)
router.put('/:id', auth, async (req, res) => {
  try {
    const updatedTask = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ success: false, message: 'Task not found or unauthorized.' });
    }

    res.json({ success: true, task: updatedTask });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to update task.', error: err.message });
  }
});

// Delete task
router.delete('/:id', auth, async (req, res) => {
  try {
    const deletedTask = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

    if (!deletedTask) {
      return res.status(404).json({ success: false, message: 'Task not found or unauthorized.' });
    }

    res.json({ success: true, message: 'Task deleted successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete task.', error: err.message });
  }
});

module.exports = router;