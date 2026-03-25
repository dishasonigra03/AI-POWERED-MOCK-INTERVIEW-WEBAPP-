const { GoogleGenAI } = require('@google/genai');
const dotenv = require('dotenv');
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const generateQuestions = async (domain, count = 5) => {
  try {
    const prompt = `Generate ${count} technical interview questions for the domain: ${domain}. Return the response strictly as a JSON array of strings, with no markdown formatting or extra text.`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    // Parse the JSON array
    let text = response.text;
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(text);
  } catch (error) {
    console.error('Error in AI generateQuestions:', error);
    // Fallback questions
    return [
      `What are the core concepts of ${domain}?`,
      `How do you handle errors in ${domain}?`,
      `Could you describe a challenging project you worked on related to ${domain}?`
    ];
  }
};

const evaluateAnswer = async (domain, question, answer) => {
  try {
    const prompt = `You are a strict technical interviewer evaluating a candidate for a ${domain} role.
Question: "${question}"
Candidate Answer: "${answer}"

Evaluate the answer based on accuracy, clarity, and depth. Provide a short feedback paragraph and a score out of 10.
Return the response STRICTLY as a JSON object with two keys: "feedback" (string) and "score" (number). Do not include markdown or extra text.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    let text = response.text;
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(text);
  } catch (error) {
    console.error('Error in AI evaluateAnswer:', error);
    return { feedback: 'Could not evaluate the answer due to an AI error.', score: 5 };
  }
};

const generateOverallReport = async (domain, qaList) => {
  try {
    const prompt = `You are an expert technical interviewer evaluating a candidate for a ${domain} role.
Based on the following Questions, Answers, and individual feedbacks/scores:
${JSON.stringify(qaList, null, 2)}

Provide a comprehensive performance report. Return STRICTLY as JSON with these exact keys:
"technicalScore" (number 0-100),
"communicationScore" (number 0-100),
"confidenceScore" (number 0-100),
"clarityScore" (number 0-100),
"overallScore" (number 0-100),
"strengths" (array of strings),
"improvements" (array of strings). Do NOT include markdown.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    let text = response.text;
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(text);
  } catch (error) {
    console.error('Error in AI generateOverallReport:', error);
    return {
      technicalScore: 50, communicationScore: 50, confidenceScore: 50, clarityScore: 50, overallScore: 50,
      strengths: ['Attempted all questions.'], improvements: ['AI generation failed, please try again.']
    };
  }
};

module.exports = { generateQuestions, evaluateAnswer, generateOverallReport };
