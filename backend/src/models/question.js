const { DataTypes } = require("sequelize");
const sequelize = require("../../config/db");
const Quiz = require("./quiz");

const Question = sequelize.define("Question", {
  type: {
    type: DataTypes.ENUM("boolean", "input", "checkbox"),
    allowNull: false,
  },
  text: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  options: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    allowNull: true,
  },
  answer: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

Question.belongsTo(Quiz, { foreignKey: "quizId" });
Quiz.hasMany(Question, { foreignKey: "quizId", onDelete: "CASCADE" });

module.exports = Question;
