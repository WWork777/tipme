import Hero from "../../../components/Admin/Hero/Hero";
import Cards from "../../../components/Admin/Cards/Cards";
import CityForm from "../../../components/City/CityForm";
import InfoFirst from "../../../components/Admin/Info/Info";
import InfoSecond from "../../../components/Admin/Info/InfoSecond";
import Quiz from "../../../components/quiz/quiz";

export const metadata = {
  title: "Администратор вебкам",
  description:
    "Ищем администратора в вебкам студию! Организация работы моделей, контроль качества трансляций, помощь в технических вопросах.",
  keywords:
    "вакансия администратор вебкам, работа администратор вебкам студия, администратор вебкам чата, управление вебкам студией, работа в вебкам индустрии, администратор онлайн студии, поддержка вебкам моделей",
  openGraph: {
    title: "Администратор вебкам",
    description:
      "Ищем администратора в вебкам студию! Организация работы моделей, контроль качества трансляций, помощь в технических вопросах.",
    url: "https://tipmestudio.ru/admin",
    images: [
      {
        url: "/OG_adm.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://tipmestudio.ru/admin",
  },
};

const Admin = () => {
  return (
    <>
      <Hero />
      <InfoSecond />
      <Cards />
      <InfoFirst />
      <CityForm page={"Вакансия администратор"} />
    </>
  );
};

export default Admin;
