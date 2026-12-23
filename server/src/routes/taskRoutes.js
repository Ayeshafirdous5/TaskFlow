
const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/taskModel');
const Project = require('../models/projectModel');
const authenticate = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

const validStatuses = ['todo', 'in-progress', 'review', 'done'];
const validPriorities = ['low', 'medium', 'high'];

// GET /api/tasks?projectId=...
router.get('/', async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.projectId) {
      if (!mongoose.isValidObjectId(req.query.projectId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid project ID.'
        });
      }

      const project = await Project.findOne({
        _id: req.query.projectId,
        owner: req.user._id
      });

      if (!project) {
        return res.status(404).json({
          success: false,
          message: 'Project not found.'
        });
      }

      filter.project = project._id;
    } else {
      const ownedProjects = await Project.find({
        owner: req.user._id
      }).select('_id');

      filter.project = {
        $in: ownedProjects.map((project) => project._id)
      };
    }

    const tasks = await Task.find(filter)
      .populate('project', 'name color')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/tasks
router.post('/', async (req, res, next) => {
  try {
    const { title, description, projectId, priority, deadline } = req.body;

    if (
      typeof title !== 'string' ||
      title.trim().length < 2 ||
      title.trim().length > 150
    ) {
      return res.status(400).json({
        success: false,
        message: 'Task title must be between 2 and 150 characters.'
      });
    }

    if (!projectId || !mongoose.isValidObjectId(projectId)) {
      return res.status(400).json({
        success: false,
        message: 'A valid project ID is required.'
      });
    }

    const project = await Project.findOne({
      _id: projectId,
      owner: req.user._id
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found.'
      });
    }

    if (
      priority !== undefined &&
      !validPriorities.includes(priority)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task priority.'
      });
    }

    if (
      deadline !== undefined &&
      deadline !== null &&
      (typeof deadline !== 'string' || Number.isNaN(Date.parse(deadline)))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task deadline.'
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      project: project._id,
      createdBy: req.user._id,
      priority,
      deadline: deadline || null
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully.',
      data: task
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/tasks/:id
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID.'
      });
    }

    const ownedProjects = await Project.find({
      owner: req.user._id
    }).select('_id');

    const task = await Task.findOne({
      _id: req.params.id,
      project: {
        $in: ownedProjects.map((project) => project._id)
      }
    }).populate('project', 'name color');

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.'
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/tasks/:id
router.patch('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID.'
      });
    }

    const allowedFields = [
      'title',
      'description',
      'status',
      'priority',
      'deadline'
    ];

    const updates = Object.keys(req.body);

    if (
      updates.length === 0 ||
      updates.some((field) => !allowedFields.includes(field))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Provide valid task fields to update.'
      });
    }

    if (
      req.body.title !== undefined &&
      (
        typeof req.body.title !== 'string' ||
        req.body.title.trim().length < 2 ||
        req.body.title.trim().length > 150
      )
    ) {
      return res.status(400).json({
        success: false,
        message: 'Task title must be between 2 and 150 characters.'
      });
    }

    if (
      req.body.status !== undefined &&
      !validStatuses.includes(req.body.status)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task status.'
      });
    }

    if (
      req.body.priority !== undefined &&
      !validPriorities.includes(req.body.priority)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task priority.'
      });
    }

    if (
      req.body.deadline !== undefined &&
      req.body.deadline !== null &&
      (
        typeof req.body.deadline !== 'string' ||
        Number.isNaN(Date.parse(req.body.deadline))
      )
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task deadline.'
      });
    }

    const ownedProjects = await Project.find({
      owner: req.user._id
    }).select('_id');

    const updateData = { ...req.body };

    if (typeof updateData.title === 'string') {
      updateData.title = updateData.title.trim();
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        project: {
          $in: ownedProjects.map((project) => project._id)
        }
      },
      updateData,
      {
        returnDocument: 'after',
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully.',
      data: task
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID.'
      });
    }

    const ownedProjects = await Project.find({
      owner: req.user._id
    }).select('_id');

    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      project: {
        $in: ownedProjects.map((project) => project._id)
      }
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
