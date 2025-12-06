import "./style.scss";
import ShowMoreButton from "./ShowMoreButton";
import Quiz from "../../../components/quiz/quiz";
import MainForm from "../../../components/City/CityForm";

export const metadata = {
  title: "Блог вебкам студии Tipmestudio — жизнь студии, вакансии и обучение",
  description:
    "Читайте последние статьи о жизни в вебкам студии Tipmestudio, вакансиях для моделей, обучении, тимбилдинге и многом другом. Узнайте, как развиваться в вебкам индустрии.",
  keywords:
    "вебкам студия tipmestudio, жизнь в студии tipmestudio, вакансии вебкам моделей, обучение в вебкам студии, тимбилдинг, стиль, свобода, индивидуальность, no nude, фотосессия моделей, отдых в студии",
  openGraph: {
    title: "Блог вебкам студии Tipmestudio — жизнь студии, вакансии и обучение",
    description:
      "Читайте последние статьи о жизни в вебкам студии Tipmestudio, вакансиях для моделей, обучении, тимбилдинге и многом другом. Узнайте, как развиваться в вебкам индустрии.",
    url: "https://tipmestudio.ru/studio-life",
    images: [
      {
        url: "/OG_tip.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://tipmestudio.ru/studio-life",
  },
};

const Blog = () => {
  return (
    <div className="blog">
      <h1 className="blog-h1">Публикации</h1>

      <ShowMoreButton />
      <MainForm />
    </div>
  );
};

export default Blog;
