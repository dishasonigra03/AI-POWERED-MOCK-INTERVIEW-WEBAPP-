const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  domain: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['in-progress', 'completed'],
    default: 'in-progress',
  },
  overallScore: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Interview', interviewSchema);
