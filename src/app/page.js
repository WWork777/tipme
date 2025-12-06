import HeroBlock from "../../components/mainComponents/HeroBlock/FirstBlock";
import Preimushestva from "../../components/mainComponents/Preimushestva";
import Savisit from "../../components/mainComponents/Savisit";
import TehUslovia from "../../components/mainComponents/TehUslovia";
import Vakansii from "../../components/mainComponents/Vakansii";
import Acordion from "../../components/mainComponents/Accordion";
import MainForm from "../../components/mainComponents/MainForm";
import MapComponent from "../../components/mainComponents/Map";
import Sochi from "../../components/mainComponents/Sochi";
import Quiz from "../../components/quiz/quiz";
import ReviewSlider from "../../components/Reviews/Rewievs";

export const metadata = {
  title: "Работа веб моделью на дому с TipmeStudio",
  description:
    "Работа веб моделью на дому с TipmeStudio. Присоединяйтесь к нашей платформе, получайте обучение и стабильный доход.",
  keywords:
    "работа веб моделью на дому без опыта, заработок веб моделью на дому, заработок для девушек в интернете, заработок для девушек в онлайн-работе,работа веб моделью в TipmeStudio, Работа веб моделью на дому, Заработок для девушек, Работа на дому для девушек, Веб модель TipmeStudio, онлайн-модель, удаленная модель, работа в видеочате,работа на дому, работа в интернете, вакансии для девушек,работа веб моделью с обучением,Как стать веб моделью на дому и зарабатывать деньги,Заработок веб моделью на платформе TipmeStudio,Работа для девушек моделью на дому без опыта",
  openGraph: {
    title: "TipmeStudio",
    description:
      "Работа веб моделью на дому с TipmeStudio. Присоединяйтесь к нашей платформе, получайте обучение и стабильный доход.",
    url: "https://tipmestudio.ru",
    images: [
      {
        url: "/OG_tip.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://tipmestudio.ru",
  },
};
export default function Home() {
  return (
    <div className="container">
      <HeroBlock />
      <Quiz />
      <Sochi />
      <Preimushestva />
      <MapComponent />
      <Savisit />
      <TehUslovia />
      <Vakansii />
      <ReviewSlider />
      <Acordion />
      <MainForm />
    </div>
  );
}
