const { ValidationError } = require("../utils/errors");

const VALID_QUESTION_TYPES = ["input", "checkbox", "boolean"];

const validateQuiz = (data) => {
  const { questions } = data;

  if (!Array.isArray(questions) || questions.length === 0) {
    throw new ValidationError("Quiz must include at least one question.");
  }

  for (const [index, q] of questions.entries()) {
    if (!VALID_QUESTION_TYPES.includes(q.type)) {
      throw new ValidationError(
        `Question ${index + 1}: Invalid type '${
          q.type
        }'. Type must be one of: input, checkbox, boolean.`
      );
    }

    if (!q.text || typeof q.text !== "string") {
      throw new ValidationError(
        `Question ${index + 1}: 'text' is required and must be a string.`
      );
    }

    if (!q.answer || typeof q.answer !== "string") {
      throw new ValidationError(
        `Question ${index + 1}: 'answer' is required and must be a string.`
      );
    }

    if (!Array.isArray(q.options)) {
      throw new ValidationError(
        `Question ${index + 1}: 'options' must be an array.`
      );
    }
  }
};

module.exports = validateQuiz;
