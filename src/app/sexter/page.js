import Hero from "../../../components/Operator/Hero/Hero";
import Cards from "../../../components/Operator/Cards/Cards";
import CityForm from "../../../components/City/CityForm";
import InfoFirst from "../../../components/Operator/Info/Info";
import InfoSecond from "../../../components/Operator/Info/InfoSecond";
import Quiz from "../../../components/quiz/quiz";

export const metadata = {
  title: "Оператор чат-общения | Работа из дома",
  description:
    "Приглашаем на работу специалистов по текстовому общению для работы со взрослой аудиторией. Требования: грамотность, умение поддерживать беседу и понимание психологии общения. Мы предлагаем: стабильные выплаты, свободное планирование времени и полную конфиденциальность.",
  keywords:
    "вакансия оператор вебкам, работа оператор вебкам студия, оператор вебкам чата, администратор вебкам, поддержка вебкам моделей, оператор трансляций, вебкам оператор работа, работа в вебкам студии",
  openGraph: {
    title: "Оператор чат-общения | Работа из дома",
    description:
      "Приглашаем на работу специалистов по текстовому общению для работы со взрослой аудиторией. Требования: грамотность, умение поддерживать беседу и понимание психологии общения. Мы предлагаем: стабильные выплаты, свободное планирование времени и полную конфиденциальность.",
    url: "https://tipmestudio.ru/sexter",
    images: [
      {
        url: "/OG_operator.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://tipmestudio.ru/sexter",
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
      <CityForm page={"Вакансия секстер"} />
    </>
  );
};

export default Admin;
