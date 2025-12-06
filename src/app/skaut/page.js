import Hero from "../../../components/Skaut/Hero/Hero";
import Cards from "../../../components/Skaut/Cards/Cards";
import CityForm from "../../../components/City/CityForm";
import InfoFirst from "../../../components/Skaut/Info/Info";
import InfoSecond from "../../../components/Skaut/Info/SecondInfo";
import Quiz from "../../../components/quiz/quiz";

export const metadata = {
  title: "Поиск вебкам моделей",
  description:
    "Ищем скаута для вебкам-студии! Высокий доход, гибкий график и возможность работать удаленно.",
  keywords:
    "вакансия скаут вебкам, работа скаут вебкам студия, поиск моделей вебкам, работа скаутом удаленно, вебкам рекрутер, вебкам агент, заработок скаутом, работа в вебкам индустрии",
  openGraph: {
    title: "Поиск вебкам моделей",
    description:
      "Ищем скаута для вебкам-студии! Высокий доход, гибкий график и возможность работать удаленно.",
    url: "https://tipmestudio.ru/skaut",
    images: [
      {
        url: "/OG_scout.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://tipmestudio.ru/skaut",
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
      <CityForm page={"Вакансия скаут"} />
    </>
  );
};

export default Admin;
