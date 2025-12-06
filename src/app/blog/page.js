import "./style.scss";
import ShowMoreButton from "./ShowMoreButton";
import Quiz from "../../../components/quiz/quiz";
import MainForm from "../../../components/City/CityForm";

export const metadata = {
  title: "Блог вебкам студии TipmeStudio",
  description:
    "Статьи о работе вебкам-моделью, все о вебкам, улучшение дохода, общение с мемберами и многое другое в блоге TipmeStudio.",
  keywords:
    "статьи, вебкам студия tipmestudio, вебкам студия tipmestudio статьи, все о вебкам, что такое вебкам, вебкам, вебкам модель, вебкам студия",
  openGraph: {
    title: "Блог вебкам студии TipmeStudio",
    description:
      "Статьи о работе вебкам-моделью, все о вебкам, улучшение дохода, общение с мемберами и многое другое в блоге TipmeStudio.",
    url: "https://tipmestudio.ru/blog",
    images: [
      {
        url: "/OG_tip.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://tipmestudio.ru/blog",
  },
};

const Blog = () => {
  return (
    <div className="blog">
      <h1 className="blog-h1">Статьи</h1>

      <ShowMoreButton />
      <MainForm page={"Страница блог"} />
    </div>
  );
};

export default Blog;
