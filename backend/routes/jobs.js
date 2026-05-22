const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const mongoose = require('mongoose');

// Helper middleware to check if MongoDB is connected
const checkDBConnection = (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Database is currently offline. Please configure a valid MONGO_URI in backend/.env'
    });
  }
  next();
};

// Apply DB connection check to all job routes
router.use(checkDBConnection);

// @route   GET /api/jobs
// @desc    Get all job applications
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ dateApplied: -1 });
    res.json({ success: true, count: jobs.length, data: jobs });
  } catch (err) {
    console.error('Error fetching jobs:', err.message);
    res.status(500).json({ success: false, message: 'Server Error fetching jobs' });
  }
});

// @route   POST /api/jobs
// @desc    Create a new job application
router.post('/', async (req, res) => {
  try {
    const { company, role, dateApplied, status, notes, salary } = req.body;
    
    // Server-side validation
    if (!company || !role) {
      return res.status(400).json({ success: false, message: 'Company and Role are required fields' });
    }

    const newJob = new Job({
      company,
      role,
      dateApplied: dateApplied || undefined,
      status: status || 'Applied',
      notes: notes || '',
      salary: salary || null
    });

    const job = await newJob.save();
    res.status(201).json({ success: true, data: job });
  } catch (err) {
    console.error('Error creating job:', err.message);
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server Error creating job application' });
  }
});

// @route   PUT /api/jobs/:id
// @desc    Update a job application
router.put('/:id', async (req, res) => {
  try {
    const { company, role, dateApplied, status, notes, salary } = req.body;
    
    let job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job application not found' });
    }

    // Update fields
    if (company !== undefined) job.company = company;
    if (role !== undefined) job.role = role;
    if (dateApplied !== undefined) job.dateApplied = dateApplied;
    if (status !== undefined) job.status = status;
    if (notes !== undefined) job.notes = notes;
    if (salary !== undefined) job.salary = salary;

    const updatedJob = await job.save();
    res.json({ success: true, data: updatedJob });
  } catch (err) {
    console.error('Error updating job:', err.message);
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Job application not found' });
    }
    res.status(500).json({ success: false, message: 'Server Error updating job application' });
  }
});

// @route   DELETE /api/jobs/:id
// @desc    Delete a job application
router.delete('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job application not found' });
    }

    await Job.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {}, message: 'Job application deleted successfully' });
  } catch (err) {
    console.error('Error deleting job:', err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Job application not found' });
    }
    res.status(500).json({ success: false, message: 'Server Error deleting job application' });
  }
});

module.exports = router;
