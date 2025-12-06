"use client";
import "./style.scss";
import Image from "next/image";
import img1 from "./1.png";
import img2 from "./2.png";
import img3 from "./3.png";
import img4 from "./4.png";
import Modal from "../../Modal";
import { useState } from "react";
import Link from "next/link";
const Vakansii = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  return (
    <>
      <div className="vakansii" id="vakansi">
        <h1>
          Доступные <span>вакансии</span>
        </h1>
        <div className="circles">
          <div className="circles-circle-one">
            <div className="circle-one-one"></div>
            <div className="circle-one-two"></div>
            <div className="circle-one-three"></div>
          </div>
          <div className="circles-circle-two">
            <div className="circle-two-one"></div>
            <div className="circle-two-two"></div>
            <div className="circle-two-three"></div>
          </div>
        </div>
        <div className="vakansii-grid">
          <div className="left-block">
            <div className="left-block-content">
              <div className="left-block-content-top">
                <h2>
                  Стань <br></br>
                  <Link href="/model">
                    <span>моделью</span>
                  </Link>
                  <br></br>нашей студии
                </h2>
                <p>
                  Для модели предусмотрена динамическая структура процента в
                  зависимости от дохода и отработанных смен.
                </p>
                <p>
                  Для других вакансий предусмотрены премии за выполнение плана
                  задач.
                </p>
              </div>
              <div className="left-block-content-bottom">
                <div className="plusi">
                  <p>Создание личного образа</p>
                  <p>Удобный график работы</p>
                  <p>Работа удаленно или на студии</p>
                  <p>Постоянное обучение или поддержка</p>
                  <p>Прозрачный процент выплат без штрафов</p>
                </div>
                <div className="left-block-content-bottom-img">
                  <Image src={img1} alt="img1" width={400} height={400}></Image>
                </div>
              </div>
            </div>
          </div>
          <div className="right-block">
            <div className="right-block-row-one">
              <div className="right-block-row-one-block-one">
                <h2>
                  Стань{" "}
                  <Link href="/admin">
                    <span>админом</span>
                  </Link>{" "}
                  нашей студии
                </h2>
                <Image src={img2} alt="img1" width={220} height={170}></Image>
              </div>
              <div className="right-block-row-one-block-two">
                <h2>
                  Стань{" "}
                  <Link href="/skaut">
                    <span>скаутом</span>
                  </Link>{" "}
                  нашей студии
                </h2>
                <Image src={img3} alt="img1" width={180} height={220}></Image>
              </div>
            </div>
            <div className="right-block-row-two">
              <div className="right-block-row-two-block-one">
                <h2 className="desktop">
                  Стань <br></br>
                  <Link href="/operator">
                    <span>Секстером</span>
                  </Link>{" "}
                  <br></br>нашей студии
                </h2>
                <h2 className="mobile">
                  Стань <br></br>
                  <span>
                    <Link href="/operator">оператором</Link>, <br></br>
                    <Link href="/admin">админом</Link> или <br></br>
                    <Link href="/skaut">скаутом</Link>
                  </span>{" "}
                  <br></br>нашей студии
                </h2>
                <button onClick={openModal}>
                  {" "}
                  <span>Написать нам</span>
                </button>
              </div>
              <div className="right-block-row-two-img">
                <Image src={img4} alt="img1" width={300} height={300}></Image>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={closeModal}></Modal>
    </>
  );
};

export default Vakansii;
