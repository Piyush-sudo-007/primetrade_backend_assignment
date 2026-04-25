const Task = require('../models/Task');
const { z } = require('zod');

// Validation schema
const taskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  description: z.string().min(1, 'Description is required').max(500),
  status: z.enum(['pending', 'in-progress', 'completed']).optional()
});

// @desc    Get all tasks
// @route   GET /api/v1/tasks
// @access  Private
exports.getTasks = async (req, res, next) => {
  try {
    let tasks;
    
    // If user is admin, return all tasks
    // If user is regular user, return only their tasks
    if (req.user.role === 'admin') {
      tasks = await Task.find().populate('user', 'name email');
    } else {
      tasks = await Task.find({ user: req.user.id });
    }

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single task
// @route   GET /api/v1/tasks/:id
// @access  Private
exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error(`Task not found with id of ${req.params.id}`);
    }

    // Make sure user owns task or is admin
    if (task.user.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403);
      throw new Error(`User ${req.user.id} is not authorized to view this task`);
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new task
// @route   POST /api/v1/tasks
// @access  Private
exports.createTask = async (req, res, next) => {
  try {
    // Validate request body
    const validatedData = taskSchema.parse(req.body);

    // Add user to req.body
    const taskData = {
      ...validatedData,
      user: req.user.id
    };

    const task = await Task.create(taskData);

    res.status(201).json({
      success: true,
      data: task
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400);
      next(new Error(error.errors.map(e => e.message).join(', ')));
    } else {
      next(error);
    }
  }
};

// @desc    Update task
// @route   PUT /api/v1/tasks/:id
// @access  Private
exports.updateTask = async (req, res, next) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error(`Task not found with id of ${req.params.id}`);
    }

    // Make sure user owns task or is admin
    if (task.user.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403);
      throw new Error(`User ${req.user.id} is not authorized to update this task`);
    }

    // Validate partial update
    const validatedData = taskSchema.partial().parse(req.body);

    task = await Task.findByIdAndUpdate(req.params.id, validatedData, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400);
      next(new Error(error.errors.map(e => e.message).join(', ')));
    } else {
      next(error);
    }
  }
};

// @desc    Delete task
// @route   DELETE /api/v1/tasks/:id
// @access  Private
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error(`Task not found with id of ${req.params.id}`);
    }

    // Make sure user owns task or is admin
    if (task.user.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403);
      throw new Error(`User ${req.user.id} is not authorized to delete this task`);
    }

    await task.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};
