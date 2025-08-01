"use client";

import React, { useState } from "react";
import { Question, QuizById } from "@/types/common.type";
import { deleteQuestion } from "@/api/common";

interface IProps {
  quizData: QuizById;
}

type UserAnswers = {
  [questionId: number]: string | string[];
};

const QuizDetailContainer = ({ quizData }: IProps) => {
  const [questions, setQuestions] = useState<Question[]>(quizData.Questions);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [submitted, setSubmitted] = useState(false);

  const handleDelete = async (id: number) => {
    try {
      await deleteQuestion(id);
      setQuestions((prev) => prev.filter((q) => q.id !== id));
      setUserAnswers((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    } catch (err) {
      console.error("Failed to delete question:", err);
    }
  };

  const handleAnswerChange = (question: Question, value: string, checked?: boolean) => {
    setUserAnswers((prev) => {
      const newAnswers = { ...prev };

      if (question.type === "checkbox") {
        const prevAnswers = (newAnswers[question.id] || []) as string[];
        if (checked) {
          newAnswers[question.id] = [...prevAnswers, value];
        } else {
          newAnswers[question.id] = prevAnswers.filter((v) => v !== value);
        }
      } else {
        newAnswers[question.id] = value;
      }

      return newAnswers;
    });
  };

  const isAnswerCorrect = (question: Question): boolean => {
    const userAnswer = userAnswers[question.id];

    if (userAnswer === undefined) return false;

    switch (question.type) {
      case "input":
      case "boolean":
        return String(userAnswer).toLowerCase() === question.answer.toLowerCase();

      case "checkbox":
        const correctAnswers = question.answer
          .split(",")
          .map((a) => a.trim().toLowerCase())
          .sort();
        const userAnsArr = (userAnswer as string[]).map((a) => a.toLowerCase()).sort();

        return (
          correctAnswers.length === userAnsArr.length &&
          correctAnswers.every((val, idx) => val === userAnsArr[idx])
        );

      default:
        return false;
    }
  };

  const isQuizCompleteAndCorrect = (): boolean => {
    if (questions.length === 0) return false;

    return questions.every((q) => isAnswerCorrect(q));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Quiz: {quizData.title}</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {questions.map((question, index) => (
          <div
            key={question.id}
            className="relative border border-gray-200 rounded-2xl p-5 bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <h2 className="text-lg font-semibold mb-2">
              {index + 1}. {question.text}
            </h2>

            {question.type === "input" && (
              <input
                type="text"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={(userAnswers[question.id] as string) || ""}
                onChange={(e) => handleAnswerChange(question, e.target.value)}
                disabled={submitted}
              />
            )}

            {question.type === "boolean" && (
              <div className="flex space-x-4">
                {["true", "false"].map((val) => (
                  <label key={val} className="inline-flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name={`boolean-${question.id}`}
                      value={val}
                      checked={userAnswers[question.id] === val}
                      onChange={() => handleAnswerChange(question, val)}
                      disabled={submitted}
                      className="cursor-pointer"
                    />
                    <span className="capitalize">{val}</span>
                  </label>
                ))}
              </div>
            )}

            {question.type === "checkbox" && (
              <div className="flex flex-col space-y-1">
                {question.options.map((opt, idx) => (
                  <label key={idx} className="inline-flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      value={opt}
                      checked={
                        (userAnswers[question.id] as string[] | undefined)?.includes(opt) || false
                      }
                      onChange={(e) => handleAnswerChange(question, opt, e.target.checked)}
                      disabled={submitted}
                      className="cursor-pointer"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {submitted && (
              <p
                className={`mt-3 font-semibold ${
                  isAnswerCorrect(question) ? "text-green-600" : "text-red-600"
                }`}
              >
                {isAnswerCorrect(question) ? "Correct" : "Is not correct"}
              </p>
            )}

            <button
              onClick={() => handleDelete(question.id)}
              className="absolute bottom-3 right-4 text-red-500 hover:text-red-700 transition-colors"
              title="Delete question"
              type="button"
              disabled={submitted}
            >
              &#10006;
            </button>
          </div>
        ))}

        <div className="text-center">
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:opacity-50"
            disabled={submitted}
          >
            Submit Quiz
          </button>

          {submitted && isQuizCompleteAndCorrect() && (
            <p className="mt-4 text-green-700 font-bold text-lg">
              Congrats! You completed the quiz successfully!
            </p>
          )}

          {submitted && !isQuizCompleteAndCorrect() && (
            <p className="mt-4 text-red-600 font-bold text-lg">
              Some answers are incorrect. Try again!
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default QuizDetailContainer;
