import { api } from "@/apiConfig";
import { Quiz } from "@/types/common.type";

export const getQuizzes = async (): Promise<Quiz[]> => {
  try {
    const res = await api.get("quizzes");
    return res.data;
  } catch (error: any) {
    return error;
  }
};

export const createQuiz = async (data: any) => {
  try {
    const res = await api.post("quizzes", data);
    return res.data;
  } catch (error: any) {
    return error;
  }
};

export const getQuizDetail = async (id: number) => {
  try {
    const res = await api.get(`quizzes/${id}`);
    return res.data;
  } catch (error: any) {
    return null;
  }
};

export const deleteQuiz = async (id: number) => {
  try {
    const res = await api.delete(`quizzes/${id}`);
    return res.data;
  } catch (error: any) {
    return null;
  }
};

export const createQuestion = async (data: any) => {
  try {
    const res = await api.post("questions", data);
    return res.data;
  } catch (error: any) {
    return null;
  }
};

export const createQuestions = async (data: any) => {
  try {
    const res = await api.post(`questions/${data.id}`, data);
    return res.data;
  } catch (error: any) {
    return null;
  }
};

export const getQuestionsForQuiz = async (id: number) => {
  try {
    const res = await api.get(`questions/quiz/${id}`);
    return res.data;
  } catch (error: any) {
    return null;
  }
};

export const deleteQuestion = async (id: number) => {
  try {
    const res = await api.delete(`questions/${id}`);
    return res.data;
  } catch (error: any) {
    return null;
  }
};
