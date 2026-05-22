const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true
  },
  role: {
    type: String,
    required: [true, 'Role/position title is required'],
    trim: true
  },
  dateApplied: {
    type: Date,
    required: [true, 'Application date is required'],
    default: Date.now
  },
  status: {
    type: String,
    required: [true, 'Status is required'],
    enum: {
      values: ['Applied', 'Interview', 'Offer', 'Rejected'],
      message: '{VALUE} is not a valid status'
    },
    default: 'Applied'
  },
  notes: {
    type: String,
    trim: true,
    default: ''
  },
  salary: {
    type: Number,
    min: [0, 'Salary cannot be negative'],
    default: null
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Job', JobSchema);
