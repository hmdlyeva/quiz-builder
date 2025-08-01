export interface Quiz {
  id: number;
  title: string;
  questionCount: number;
}

export interface Question {
  id: number;
  type: string;
  text: string;
  options: string[];
  answer: string;
  quizId: number;
}

export interface QuizById {
  id: string;
  title: string;
  questionCount: number;
  Questions: Question[];
}

export interface CreateQuestionType {
  type: string;
  text: string;
  options: string[];
  answer: string;
}

export interface CreateQuizType {
  title: string;
  questions: [
    {
      type: string;
      text: string;
      options: string[];
      answer: string;
    },
  ];
}
