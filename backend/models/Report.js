const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  interview: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Interview',
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  technicalScore: { type: Number, default: 0 },
  communicationScore: { type: Number, default: 0 },
  confidenceScore: { type: Number, default: 0 },
  clarityScore: { type: Number, default: 0 },
  overallScore: { type: Number, default: 0 },
  strengths: [String],
  improvements: [String],
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
