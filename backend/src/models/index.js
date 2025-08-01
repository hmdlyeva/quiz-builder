const Quiz = require("./quiz");
const Question = require("./question");

Quiz.hasMany(Question, { foreignKey: "quizId", onDelete: "CASCADE" });
Question.belongsTo(Quiz, { foreignKey: "quizId" });

module.exports = {
  Quiz,
  Question,
};
