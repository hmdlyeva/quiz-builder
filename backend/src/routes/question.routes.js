/**
 * @swagger
 * tags:
 *   name: Question
 *   description: Question API
 */

/**
 * @swagger
 * /questions:
 *   post:
 *     summary: Create a new question
 *     tags: [Question]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *               text:
 *                 type: string
 *               options:
 *                 type: array
 *                 items:
 *                   type: string
 *               answer:
 *                 type: string
 *               quizId:
 *                 type: integer
 *             required:
 *               - text
 *               - options
 *               - answer
 *               - quizId
 *     responses:
 *       201:
 *         description: Question created successfully
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /questions/{id}:
 *   post:
 *     summary: Create multiple questions for a quiz
 *     tags: [Question]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Quiz ID
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               questions:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     type:
 *                       type: string
 *                     text:
 *                       type: string
 *                     options:
 *                       type: array
 *                       items:
 *                         type: string
 *                     answer:
 *                       type: string
 *     responses:
 *       201:
 *         description: Questions created in bulk successfully
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /questions:
 *   get:
 *     summary: Get all questions
 *     tags: [Question]
 *     responses:
 *       200:
 *         description: List of all questions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Question'
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /questions/quiz/{id}:
 *   get:
 *     summary: Get questions by quiz ID
 *     tags: [Question]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Quiz ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of questions for the specified quiz
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Question'
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Question:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         text:
 *           type: string
 *         options:
 *           type: array
 *           items:
 *             type: string
 *         answer:
 *           type: string
 *         quizId:
 *           type: integer
 *       required:
 *         - text
 *         - options
 *         - answer
 *         - quizId
 */

/**
 * @swagger
 * /questions/{id}:
 *   delete:
 *     summary: Delete a question by ID
 *     tags: [Question]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Question ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Question deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Question deleted successfully
 *       404:
 *         description: Question not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Question not found
 *       500:
 *         description: Internal server error
 */

const router = require("express").Router();
const {
  createQuestion,
  createQuestionsForQuiz,
  getAllQuestions,
  getQuestionsByQuizId,
  deleteQuestion,
} = require("../controllers/question.controller");

router.post("/", createQuestion);
router.post("/:id", createQuestionsForQuiz);
router.get("/", getAllQuestions);
router.get("/quiz/:id", getQuestionsByQuizId);
router.delete("/:id", deleteQuestion);

module.exports = router;
