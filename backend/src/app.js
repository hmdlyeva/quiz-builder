const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("../config/db");

const app = express();

app.use(cors());
const bodyParser = require("body-parser");
app.use(bodyParser.json());

sequelize
  .authenticate()
  .then(() => console.log("Database connected"))
  .catch((err) => console.error("Unable to connect to DB:", err));

sequelize.sync({ alter: true }).then(() => console.log("All models synced"));

const { swaggerUi, swaggerSpec } = require("./swagger");
const port = process.env.PORT || 8080;

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const quizRoutes = require("./routes/quiz.routes");
app.use("/quizzes", quizRoutes);

const questionRoutes = require("./routes/question.routes");
app.use("/questions", questionRoutes);

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
