
const express = require('express');
const mongoose = require('mongoose');
const Project = require('../models/projectModel');
const Task = require('../models/taskModel');
const authenticate = require('../middleware/auth');

const router = express.Router();

// All project routes require authentication
router.use(authenticate);

// GET /api/projects - Get logged-in user's projects
router.get('/', async (req, res, next) => {
  try {
    const projects = await Project.find({
      owner: req.user._id
    }).sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/projects - Create a project
router.post('/', async (req, res, next) => {
  try {
    const { name, description, color } = req.body;

    if (typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Project name must contain at least 2 characters.'
      });
    }

    const project = await Project.create({
      name: name.trim(),
      description,
      color,
      owner: req.user._id
    });

    res.status(201).json({
      success: true,
      message: 'Project created successfully.',
      data: project
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/projects/:id - Get a single project
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid project ID.'
      });
    }

    const project = await Project.findOne({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found.'
      });
    }

    res.status(200).json({
      success: true,
      data: project
    });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/projects/:id - Update a project
router.patch('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid project ID.'
      });
    }

    const allowedFields = ['name', 'description', 'color'];
    const updates = Object.keys(req.body);

    if (
      updates.length === 0 ||
      updates.some((field) => !allowedFields.includes(field))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Provide valid project fields to update.'
      });
    }

    if (
      req.body.name !== undefined &&
      (typeof req.body.name !== 'string' || req.body.name.trim().length < 2)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Project name must contain at least 2 characters.'
      });
    }

    const updateData = { ...req.body };

    if (typeof updateData.name === 'string') {
      updateData.name = updateData.name.trim();
    }

    const project = await Project.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user._id
      },
      updateData,
      {
        returnDocument: 'after',
        runValidators: true
      }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Project updated successfully.',
      data: project
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/projects/:id - Delete a project and its tasks
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid project ID.'
      });
    }

    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found.'
      });
    }

    await Task.deleteMany({
      project: project._id
    });

    res.status(200).json({
      success: true,
      message: 'Project and its tasks deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
