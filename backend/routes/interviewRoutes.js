const express = require('express');
const { startInterview, submitAnswer, finishInterview, getInterviewHistory, getReport } = require('../controllers/interviewController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, startInterview).get(protect, getInterviewHistory);
router.post('/answer', protect, submitAnswer);
router.post('/:interviewId/finish', protect, finishInterview);
router.get('/:interviewId/report', protect, getReport);

module.exports = router;
