"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CreateQuestionType, Question } from "@/types/common.type";
import { createQuiz } from "@/api/common";

type QuestionType = "boolean" | "input" | "checkbox";

const CreateContainer = () => {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState<CreateQuestionType[]>([]);
  const router = useRouter();

  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
      {
        text: "",
        type: "input",
        options: [],
        answer: "",
      },
    ]);
  };

  const handleRemoveQuestion = (index: number) => {
    const updated = [...questions];
    updated.splice(index, 1);
    setQuestions(updated);
  };

  const handleQuestionChange = (index: number, field: keyof CreateQuestionType, value: any) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex: number, optIndex: number, value: string) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  const handleAddOption = (qIndex: number) => {
    const updated = [...questions];
    updated[qIndex].options.push("");
    setQuestions(updated);
  };

  const handleRemoveOption = (qIndex: number, optIndex: number) => {
    const updated = [...questions];
    updated[qIndex].options.splice(optIndex, 1);
    setQuestions(updated);
  };

  const handleSubmit = async () => {
    try {
      const res = await createQuiz({ title, questions });
      console.log(res);
      if (res.quiz) {
        router.push("/quizzes");
      } else {
        alert(res.response.data.error);
      }
    } catch (err) {
      console.error("Failed to create quiz", err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Create New Quiz</h1>

      <input
        type="text"
        placeholder="Quiz Title"
        className="w-full p-3 border border-gray-300 rounded mb-6"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {questions.map((q, qIndex) => (
        <div key={qIndex} className="border rounded p-4 mb-6 bg-white shadow">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-medium">Question {qIndex + 1}</h2>
            <button
              type="button"
              className="text-red-500 hover:underline"
              onClick={() => handleRemoveQuestion(qIndex)}
            >
              Remove
            </button>
          </div>

          <input
            type="text"
            placeholder="Enter question text"
            className="w-full p-2 border border-gray-300 rounded mb-3"
            value={q.text}
            onChange={(e) => handleQuestionChange(qIndex, "text", e.target.value)}
          />

          <select
            className="w-full p-2 border border-gray-300 rounded mb-3"
            value={q.type}
            onChange={(e) => handleQuestionChange(qIndex, "type", e.target.value as QuestionType)}
          >
            <option value="input">Input</option>
            <option value="boolean">Boolean</option>
            <option value="checkbox">Checkbox</option>
          </select>

          {q.type === "boolean" && (
            <div className="flex gap-4 mb-3">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`boolean-${qIndex}`}
                  value="true"
                  onChange={() => handleQuestionChange(qIndex, "answer", "true")}
                  checked={q.answer === "true"}
                />
                True
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`boolean-${qIndex}`}
                  value="false"
                  onChange={() => handleQuestionChange(qIndex, "answer", "false")}
                  checked={q.answer === "false"}
                />
                False
              </label>
            </div>
          )}

          {q.type === "checkbox" && (
            <div className="space-y-2">
              {q.options.map((opt, optIndex) => (
                <div key={optIndex} className="flex gap-2 items-center">
                  <input
                    type="text"
                    placeholder={`Option ${optIndex + 1}`}
                    className="p-2 border rounded w-full"
                    value={opt}
                    onChange={(e) => handleOptionChange(qIndex, optIndex, e.target.value)}
                  />
                  <input
                    type="checkbox"
                    checked={q.answer.split(",").includes(opt)}
                    onChange={(e) => {
                      const currentAnswers = q.answer ? q.answer.split(",") : [];
                      let updatedAnswers = [...currentAnswers];

                      if (e.target.checked) {
                        updatedAnswers.push(opt);
                      } else {
                        updatedAnswers = updatedAnswers.filter((a) => a !== opt);
                      }

                      handleQuestionChange(qIndex, "answer", updatedAnswers.join(","));
                    }}
                  />
                  <button
                    type="button"
                    className="text-sm text-red-400 hover:text-red-600"
                    onClick={() => handleRemoveOption(qIndex, optIndex)}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="text-blue-500 text-sm mt-2"
                onClick={() => handleAddOption(qIndex)}
              >
                + Add Option
              </button>
            </div>
          )}

          {q.type === "input" && (
            <input
              type="text"
              placeholder="Correct Answer"
              className="w-full mt-3 p-2 border rounded"
              value={q.answer}
              onChange={(e) => handleQuestionChange(qIndex, "answer", e.target.value)}
            />
          )}
        </div>
      ))}

      <button
        type="button"
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mb-6"
        onClick={handleAddQuestion}
      >
        + Add Question
      </button>

      <div>
        <button
          type="button"
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
          onClick={handleSubmit}
        >
          Submit Quiz
        </button>
      </div>
    </div>
  );
};

export default CreateContainer;
