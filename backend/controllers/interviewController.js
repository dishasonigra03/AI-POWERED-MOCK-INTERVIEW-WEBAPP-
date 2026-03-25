const Interview = require('../models/Interview');
const Question = require('../models/Question');
const Report = require('../models/Report');
const { generateQuestions, evaluateAnswer, generateOverallReport } = require('../services/aiService');

const startInterview = async (req, res) => {
  try {
    const { domain } = req.body;
    const interview = await Interview.create({
      user: req.user.id,
      domain,
    });

    const questionsArray = await generateQuestions(domain, 5);

    const questionsToInsert = questionsArray.map((qText) => ({
      interview: interview._id,
      questionText: qText,
    }));

    const insertedQuestions = await Question.insertMany(questionsToInsert);

    res.status(201).json({
      interview,
      questions: insertedQuestions,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const submitAnswer = async (req, res) => {
  try {
    const { questionId, answer } = req.body;
    const question = await Question.findById(questionId).populate('interview');
    
    if (!question) return res.status(404).json({ message: 'Question not found' });
    if (question.interview.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const evaluation = await evaluateAnswer(question.interview.domain, question.questionText, answer);

    question.userAnswer = answer;
    question.feedback = evaluation.feedback;
    question.score = evaluation.score;
    await question.save();

    res.json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const finishInterview = async (req, res) => {
  try {
    const { interviewId } = req.params;
    const interview = await Interview.findById(interviewId);
    
    if (!interview || interview.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const questions = await Question.find({ interview: interviewId });
    const qaList = questions.map(q => ({
      question: q.questionText,
      answer: q.userAnswer,
      feedback: q.feedback,
      score: q.score,
    }));

    const reportData = await generateOverallReport(interview.domain, qaList);

    const report = await Report.create({
      interview: interviewId,
      user: req.user.id,
      technicalScore: reportData.technicalScore,
      communicationScore: reportData.communicationScore,
      confidenceScore: reportData.confidenceScore,
      clarityScore: reportData.clarityScore,
      overallScore: reportData.overallScore,
      strengths: reportData.strengths,
      improvements: reportData.improvements,
    });

    interview.status = 'completed';
    interview.overallScore = reportData.overallScore;
    await interview.save();

    res.json({ interview, report });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getInterviewHistory = async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(interviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getReport = async (req, res) => {
  try {
    const { interviewId } = req.params;
    const report = await Report.findOne({ interview: interviewId, user: req.user.id });
    if (!report) return res.status(404).json({ message: 'Report not found' });
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { startInterview, submitAnswer, finishInterview, getInterviewHistory, getReport };
