const questionService = require("../services/question.service");
const validateQuiz = require("../validation/validateQuiz");

const createQuestion = async (req, res) => {
  try {
    const newQuestion = await questionService.createQuestion(req.body);
    res.status(201).json(newQuestion);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

const createQuestionsForQuiz = async (req, res) => {
  const { id } = req.params;
  const { questions } = req.body;

  try {
    validateQuiz(req.body);
    const createdQuestions = await questionService.createQuestionsBulk(
      questions,
      id
    );
    res.status(201).json(createdQuestions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllQuestions = async (req, res) => {
  try {
    const questions = await questionService.getAllQuestions();
    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getQuestionsByQuizId = async (req, res) => {
  try {
    const id = req.params.id;
    const questions = await questionService.getQuestionsByQuizId(id);
    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await questionService.deleteQuestion(id);
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

module.exports = {
  createQuestion,
  createQuestionsForQuiz,
  getAllQuestions,
  getQuestionsByQuizId,
  deleteQuestion,
};
