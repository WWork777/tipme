import Hero from "../../../components/Model/Hero/Hero";
import Cards from "../../../components/Model/Cards/Cards";
import CityForm from "../../../components/City/CityForm";
import Info from "../../../components/Model/Info/Info";
import InfoSecond from "../../../components/Model/Info/SecondInfo";
import Quiz from "../../../components/quiz/quiz";

export const metadata = {
  title: "Работа вебкам моделью",
  description:
    "Ищем вебкам моделей! Высокий доход, свободный график, полная анонимность и работа из любой точки мира. Без опыта – обучим!",
  keywords:
    "вакансия вебкам модель, работа вебкам моделью, вебкам студия работа, работа для девушек, заработок онлайн, работа без опыта, удаленная работа для девушек, высокооплачиваемая работа",
  openGraph: {
    title: "Работа вебкам моделью",
    description:
      "Ищем вебкам моделей! Высокий доход, свободный график, полная анонимность и работа из любой точки мира. Без опыта – обучим!",
    url: "https://tipmestudio.ru/model",
    images: [
      {
        url: "/OG_model.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://tipmestudio.ru/model",
  },
};

const Admin = () => {
  return (
    <>
      <Hero />
      <Quiz />
      <InfoSecond />
      <Cards />
      <Info />
      <CityForm page={"Вакансия модель"} />
    </>
  );
};

export default Admin;
