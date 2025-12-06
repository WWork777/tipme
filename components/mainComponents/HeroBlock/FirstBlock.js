"use client";
import "./style.scss";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import slide1 from "./slide1.png";
import slide2 from "./slide2.png";
import slide3 from "./slide3.png";
import slide4 from "./slide4.png";
import Modal from "../../Modal";
import Link from "next/link";

const FirstBlock = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="firstblock">
      <div className="circle-container">
        <div className="circle circle-large"></div>
        <div className="circle circle-medium"></div>
        <div className="circle circle-small"></div>
      </div>
      <div className="text">
        <h1>Работа</h1>
        <h1>Веб моделью</h1>
        <h1>На стримах</h1>
        <p>
          Получай от <span>1000$</span> в месяц
        </p>
        <button className="firstblock-button" onClick={openModal}>
          <p style={{ color: "black" }}>НАПИСАТЬ НАМ</p>
        </button>
      </div>
      <Modal isOpen={isModalOpen} onClose={closeModal}></Modal>
      <div className="slider">
        <Swiper
          spaceBetween={100}
          loop={true}
          slidesPerView={"auto"}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          modules={[Navigation, Pagination, Autoplay]}
        >
          <SwiperSlide className="slide slide1">
            <h2>
              Создание <br></br> личного <br></br> образа
            </h2>
            <div className="image-container">
              <Image src={slide1} width={500} height={500} alt="slide1" />
            </div>
          </SwiperSlide>
          <SwiperSlide className="slide slide2">
            <h2>
              Удобный <br></br>график <br></br> работы
            </h2>
            <div className="image-container">
              <Image src={slide2} width={450} height={400} alt="slide1" />
            </div>
          </SwiperSlide>
          <SwiperSlide className="slide slide3">
            <h2>
              Работа <br></br>удаленно <br></br> или на студии
            </h2>
            <div className="image-container">
              <Image src={slide3} width={500} height={500} alt="slide1" />
            </div>
          </SwiperSlide>
          <SwiperSlide className="slide slide4">
            <h2>
              Постоянное <br></br>обучение <br></br> и поддержка
            </h2>
            <div className="image-container">
              <Image src={slide4} width={400} height={400} alt="slide1" />
            </div>
          </SwiperSlide>
        </Swiper>
        <button className="swiper-button-prev"></button>
        <button className="swiper-button-next"></button>
      </div>
      <div className="mobile-text">
        <h1>
          Работа веб моделью на стримах <br></br> получай от <span>1000$</span>{" "}
          в месяц
        </h1>
        <button className="mobile-firstblock-button" onClick={openModal}>
          <p>МНЕ ИНТЕРЕСНО</p>
        </button>
      </div>
      <div className="mobile-slider">
        <Swiper
          spaceBetween={50}
          navigation
          modules={[Navigation, Pagination]}
          breakpoints={{
            600: {
              slidesPerView: 1,
            },

            900: {
              slidesPerView: 2,
            },
          }}
        >
          <SwiperSlide className="mobile-slide mobile-slide1">
            <h2>
              Создание <br></br> личного <br></br> образа
            </h2>
            <div className="image-container">
              <Image src={slide1} width={400} height={400} alt="slide1" />
            </div>
          </SwiperSlide>
          <SwiperSlide className="mobile-slide mobile-slide2">
            <h2>
              Удобный <br></br>график <br></br> работы
            </h2>
            <div className="image-container">
              <Image src={slide2} width={400} height={400} alt="slide1" />
            </div>
          </SwiperSlide>
          <SwiperSlide className="mobile-slide mobile-slide3">
            <h2>
              Работа <br></br>удаленно <br></br> или на студии
            </h2>
            <div className="image-container">
              <Image src={slide3} width={400} height={400} alt="slide1" />
            </div>
          </SwiperSlide>
          <SwiperSlide className="mobile-slide mobile-slide4">
            <h2>
              Постоянное <br></br>обучение <br></br> и поддержка
            </h2>
            <div className="image-container">
              <Image src={slide4} width={400} height={400} alt="slide1" />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default FirstBlock;
