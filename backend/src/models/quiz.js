const { DataTypes } = require("sequelize");
const sequelize = require("../../config/db");

const Quiz = sequelize.define("Quiz", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  questionCount: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = Quiz;
