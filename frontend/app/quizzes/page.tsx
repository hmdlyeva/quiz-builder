import { getQuizzes } from "@/api/common";
import QuizzesContainer from "../../container/quizzesContainer";

export default async function Quizzes() {
  const quizzesDataPromise = await getQuizzes();
  const [quizzesData] = await Promise.all([quizzesDataPromise]);

  return <QuizzesContainer quizzesData={quizzesData} />;
}
