import Hero from "../../../components/City/Hero/Hero";
import RussiaMap from "../../../components/mainComponents/Map";
import AccordionCity from "../../../components/City/AccordionCity";
import CityForm from "../../../components/City/CityForm";
import Quiz from "../../../components/quiz/quiz";

export const metadata = {
  title: "TipmeStudio города в которых мы работаем",
  description:
    "Ищи свой город и прсоединяйся к нам! Вебкам студия TipmeStudio.",
  keywords:
    "tipmestudio контакты, tipmestudio, контакты, вебкам, вебкам студия, вебкам студия tipmestudio, вебкам студия tipmestudio контакты, tipmestudio города",
  openGraph: {
    title: "TipmeStuido города в которых мы работаем",
    description:
      "Ищи свой город и прсоединяйся к нам! Вебкам студия TipmeStudio.",
    url: "https://tipmestudio.ru/city",
    images: [
      {
        url: "/OG_city.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://tipmestudio.ru/city",
  },
};

const City = () => {
  return (
    <>
      <Hero />
      <Quiz />
      <RussiaMap />
      <AccordionCity />
      <CityForm page={"Страница города"} />
    </>
  );
};

export default City;
