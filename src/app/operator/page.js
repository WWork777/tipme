import Hero from "../../../components/Operator/Hero/Hero";
import Cards from "../../../components/Operator/Cards/Cards";
import CityForm from "../../../components/City/CityForm";
import InfoFirst from "../../../components/Operator/Info/Info";
import InfoSecond from "../../../components/Operator/Info/InfoSecond";
import Quiz from "../../../components/quiz/quiz";

export const metadata = {
  title: "Оператор вебкам",
  description:
    "Ищем оператора в вебкам студию! Работа с комфортом, удобный график, высокая зарплата и перспективы роста.",
  keywords:
    "вакансия оператор вебкам, работа оператор вебкам студия, оператор вебкам чата, администратор вебкам, поддержка вебкам моделей, оператор трансляций, вебкам оператор работа, работа в вебкам студии",
  openGraph: {
    title: "Оператор вебкам",
    description:
      "Ищем оператора в вебкам студию! Работа с комфортом, удобный график, высокая зарплата и перспективы роста.",
    url: "https://tipmestudio.ru/operator",
    images: [
      {
        url: "/OG_operator.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://tipmestudio.ru/operator",
  },
};

const Admin = () => {
  return (
    <>
      <Hero />
      <Quiz />
      <InfoSecond />

      <Cards />
      <InfoFirst />
      <CityForm page={"Вакансия оператор"} />
    </>
  );
};

export default Admin;
