"use client";
import "./style.scss";
import Image from "next/image";
import img1 from "./image1.png";
import Modal from "../../Modal";
import { useState } from "react";
import Link from "next/link";

const Savisit = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  return (
    <div className="savisit">
      <h1>
        Все Зависит от <span>тебя!</span>
      </h1>
      <div className="savisit-block">
        <div className="left-block">
          <div className="left-block-text">
            <h2>Мы ищем</h2>
            <ol>
              <li>Возраст от 18 до 30 лет.</li>
              <li>Наличие мобильного телефона или компьютера.</li>
              <li>Коммуникабельность</li>
              <li>Пунктуальность.</li>
              <li>30+ часов в неделю.</li>
              <li>Ответственность и умение работать на результат.</li>
              <li>Готовность обучаться новым навыкам.</li>
            </ol>
            <button className="savisit-button" onClick={openModal}>
              <span>Написать нам</span>
            </button>
          </div>
        </div>
        <div className="circle">
          <div className="circle-one"></div>
          <div className="circle-two"></div>
          <div className="white-fon"></div>
          <Image src={img1} alt="img1" width={500} height={500}></Image>
        </div>
        <div className="right-block">
          <div className="right-block-text">
            <h2>Ты получаешь</h2>
            <ol>
              <li>Гарантированный доход для начинающих моделей.</li>
              <li>Заработок от 1000$ (120к в месяц).</li>
              <li>Удобный формат выплат по согласованию на собеседовании.</li>
              <li>Обучение, поддержка и развитие на всех этапах.</li>
              <li>Гибкий рабочий график.</li>
              <li>Аксессуары для работы.</li>
              <li>Создание образа.</li>
            </ol>
          </div>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={closeModal}></Modal>
    </div>
  );
};

export default Savisit;
