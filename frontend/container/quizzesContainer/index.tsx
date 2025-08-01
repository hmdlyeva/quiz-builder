"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Quiz } from "@/types/common.type";
import { deleteQuiz, getQuizzes } from "@/api/common";

interface IProps {
  quizzesData: Quiz[];
}

const QuizzesContainer = ({ quizzesData }: IProps) => {
  const [quizzes, setQuizzes] = useState<Quiz[]>(quizzesData);
  const [loading, setLoading] = useState(false);

  const fetchQuizzes = async () => {
    try {
      const updated = await getQuizzes();
      setQuizzes(updated);
    } catch (error) {
      console.error("Failed to fetch quizzes:", error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setLoading(true);
      await deleteQuiz(id);
      await fetchQuizzes();
    } catch (error) {
      console.error("Failed to delete quiz:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Quiz List</h1>
      {loading && <p className="text-sm text-gray-500">Loading...</p>}

      <div className="mb-6 flex justify-center">
        <Link href="/create">
          <p className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
            Create Quiz
          </p>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="relative bg-white rounded-xl shadow-md p-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg border border-gray-200"
          >
            <Link href={`/quizzes/${quiz.id}`} className="block">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">{quiz.title}</h2>
              <p className="text-sm text-gray-600">Questions: {quiz.questionCount}</p>
            </Link>

            <button
              onClick={() => handleDelete(quiz.id)}
              className="absolute bottom-3 right-3 text-red-500 hover:text-red-700 text-xl"
              aria-label="Delete quiz"
            >
              &#10006;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizzesContainer;
