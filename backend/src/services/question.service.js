const Question = require("../models/question");
const Quiz = require("../models/quiz");
const VALID_QUESTION_TYPES = ["input", "checkbox", "boolean"];
const { ValidationError } = require("../utils/errors");

const createQuestion = async (questionData) => {
  const { quizId } = questionData;
  const quiz = await Quiz.findByPk(quizId);
  if (!quiz) {
    const error = new Error(`Quiz with id ${quizId} not found.`);
    error.status = 404;
    throw error;
  }
  if (!VALID_QUESTION_TYPES.includes(questionData.type)) {
    throw new ValidationError(
      `Question: Invalid type '${questionData.type}'. Type must be one of: input, checkbox, boolean.`
    );
  }
  return await Question.create(questionData);
};

const createQuestionsBulk = async (questions, id) => {
  if (!Array.isArray(questions) || questions.length === 0) {
    throw new ValidationError("Quiz must include at least one question.");
  }
  const questionData = questions.map((q) => ({
    ...q,
    quizId: id,
  }));
  return await Question.bulkCreate(questionData);
};

const getAllQuestions = async () => {
  return await Question.findAll();
};

const getQuestionsByQuizId = async (id) => {
  return await Question.findAll({ where: { quizId: id } });
};

const deleteQuestion = async (id) => {
  const question = await Question.findByPk(id);
  if (!question) {
    throw new Error("Question not found");
  }
  await question.destroy();
  return { message: "Question deleted successfully" };
};

module.exports = {
  createQuestion,
  createQuestionsBulk,
  getAllQuestions,
  getQuestionsByQuizId,
  deleteQuestion,
};
