const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  interview: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Interview',
  },
  questionText: {
    type: String,
    required: true,
  },
  userAnswer: {
    type: String,
    default: '',
  },
  feedback: {
    type: String,
    default: '',
  },
  score: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Question', questionSchema);
