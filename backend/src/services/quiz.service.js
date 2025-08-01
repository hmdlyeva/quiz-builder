const Quiz = require("../models/quiz");
const Question = require("../models/question");
const sequelize = require("../../config/db");

async function createQuiz(data) {
  const { title, questions } = data;
  if (!title || typeof title !== "string") {
    throw new Error("Quiz title is required and must be a string.");
  }
  if (!Array.isArray(questions) || questions.length === 0) {
    throw new ValidationError("Quiz must include at least one question.");
  }
  const quiz = await Quiz.create({ title, questionCount: questions.length });

  const createdQuestions = await Promise.all(
    questions.map((q) => Question.create({ ...q, quizId: quiz.id }))
  );

  return { quiz, questions: createdQuestions };
}

async function getAllQuizzes() {
  const quizzes = await Quiz.findAll({
    include: [
      {
        model: Question,
        attributes: [],
        required: false,
      },
    ],
    attributes: {
      include: [
        [
          sequelize.fn("COUNT", sequelize.col("Questions.quizId")),
          "questionCount",
        ],
      ],
    },
    group: ["Quiz.id"],
  });
  return quizzes;
}

async function getQuizById(id) {
  const quiz = await Quiz.findByPk(id, {
    include: Question,
  });

  if (!quiz) return null;

  const quizJSON = quiz.toJSON();
  quizJSON.questionCount = quizJSON.Questions?.length || 0;

  return quizJSON;
}

async function deleteQuiz(id) {
  const quiz = await Quiz.findByPk(id);
  if (!quiz) return null;

  await Question.destroy({ where: { quizId: id } });

  await quiz.destroy();
  return true;
}

module.exports = {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  deleteQuiz,
};
