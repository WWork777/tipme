import "./style.scss";
import Hero from "../../../components/Sochi/Hero/Hero";
import SecondBlock from "../../../components/Sochi/SecondBlock/SecondBlock";
import ThreedBlock from "../../../components/Sochi/ThreedBlock";
import FourBlock from "../../../components/Sochi/FourBlock";
import FiveBlock from "../../../components/Sochi/FiveBlock";
import CityForm from "../../../components/City/CityForm";
import Taxi from "../../../components/Sochi/Taxi";
import Quiz from "../../../components/quiz/quiz";

export const metadata = {
  title: "Открытие новой студии в Сочи | Поиск вебкам моделей",
  description:
    "Мы с радостью объявляем об открытии новой студии Tipme Studio в самом сердце города Сочи.",
  keywords:
    "вебкам сочи, вакансия вебкам сочи, вакансия скаут вебкам, работа скаут вебкам студия, поиск моделей вебкам, работа скаутом удаленно, вебкам рекрутер, вебкам агент, заработок скаутом, работа в вебкам индустрии",
  openGraph: {
    title: "Открытие новой студии в Сочи | Поиск вебкам моделей",
    description:
      "Мы с радостью объявляем об открытии новой студии Tipme Studio в самом сердце города Сочи.",
    url: "https://tipmestudio.ru/sochi",
    images: [
      {
        url: "/OG_tip.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://tipmestudio.ru/sochi",
  },
};

const Sochi = () => {
  return (
    <>
      <Hero />
      <Quiz />
      <SecondBlock />
      <ThreedBlock />
      <FourBlock />
      <Taxi />
      {/* <FiveBlock/> */}
      <CityForm page={"Страница Сочи"} />
    </>
  );
};

export default Sochi;
