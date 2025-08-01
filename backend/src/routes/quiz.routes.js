/**
 * @swagger
 * tags:
 *   name: Quiz
 *   description: Quiz API
 */

/**
 * @swagger
 * /quizzes:
 *   post:
 *     summary: Create a new quiz with questions
 *     tags: [Quiz]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - questions
 *             properties:
 *               title:
 *                 type: string
 *               questions:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - text
 *                     - options
 *                     - answer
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
 *         description: Quiz and questions created successfully
 *       400:
 *         description: Bad request
 */

/**
 * @swagger
 * /quizzes:
 *   get:
 *     summary: Get all quizzes
 *     tags: [Quiz]
 *     responses:
 *       200:
 *         description: List of quizzes
 */

/**
 * @swagger
 * /quizzes/{id}:
 *   get:
 *     summary: Get quiz by ID
 *     tags: [Quiz]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Quiz data
 *       404:
 *         description: Quiz not found
 */

/**
 * @swagger
 * /quizzes/{id}:
 *   delete:
 *     summary: Delete quiz by ID
 *     tags: [Quiz]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Quiz deleted
 *       404:
 *         description: Quiz not found
 */

const router = require("express").Router();
const {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  deleteQuiz,
} = require("../controllers/quiz.controller");

router.post("/", createQuiz);
router.get("/", getAllQuizzes);
router.get("/:id", getQuizById);
router.delete("/:id", deleteQuiz);

module.exports = router;
