"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import styles from "./styles.module.scss";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";

const ReviewSlider = () => {
  const reviews = [
    {
      id: 1,
      image: "/reviews/rewiev.png",
      alt: "Отзыв 1",
    },
    {
      id: 2,
      image: "/reviews/rewiev2.png",
      alt: "Отзыв 2",
    },
    {
      id: 3,
      image: "/reviews/rewiev3.png",
      alt: "Отзыв 3",
    },
    {
      id: 4,
      image: "/reviews/rewiev4.png",
      alt: "Отзыв 4",
    },
    {
      id: 5,
      image: "/reviews/rewiev5.png",
      alt: "Отзыв 5",
    },
    {
      id: 6,
      image: "/reviews/rewiev6.png",
      alt: "Отзыв 6",
    },
    {
      id: 7,
      image: "/reviews/rewiev7.png",
      alt: "Отзыв 7",
    },
    {
      id: 8,
      image: "/reviews/rewiev8.png",
      alt: "Отзыв 8",
    },
    {
      id: 9,
      image: "/reviews/rewiev9.png",
      alt: "Отзыв 9",
    },
    {
      id: 10,
      image: "/reviews/rewiev10.png",
      alt: "Отзыв 10",
    },
  ];

  return (
    <div className={styles.reviewSliderWrapper}>
      <h1>Отзывы</h1>
      <div className={styles.reviewSliderContainer}>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          className={styles.swiperCustom}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
            1200: {
              slidesPerView: 4,
            },
          }}
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <div className={styles.reviewSlide}>
                <div className={styles.reviewImageWrapper}>
                  <Image src={review.image} alt={review.alt} fill />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ReviewSlider;
