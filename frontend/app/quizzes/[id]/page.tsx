import { getQuizDetail, getQuizzes } from "@/api/common";
import QuizDetailContainer from "@/container/quizDetailContainer";

interface IProps {
  params: Promise<{ id: string }>;
}

const QuizDetail = async ({ params }: IProps) => {
  const { id } = await params;
  const quizDataPromise = await getQuizDetail(Number(id));
  const [quizData] = await Promise.all([quizDataPromise]);

  return <QuizDetailContainer quizData={quizData} />;
};

export default QuizDetail;
