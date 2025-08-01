import { getQuizzes } from "@/api/common";
import HomeContainer from "../container/homeContainer";

export default async function Home() {
  const quizzesDataPromise = await getQuizzes();
  const [quizzesData] = await Promise.all([quizzesDataPromise]);

  return <HomeContainer quizzesData={quizzesData} />;
}
