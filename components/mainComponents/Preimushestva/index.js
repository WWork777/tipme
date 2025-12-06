"use client";
import './style.scss'
import card1 from './card1.png'
import card2 from './card2.png'
import card3 from './card3.png'
import card4 from './card4.png'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Preimushestva = () => {
    return(
        <>
            <div className='preimushestva' id='whyus'>
                <h1>Преимущества <span>студии</span></h1>
                <div className='grid'>
                    <div className='card first'>
                        <Image src={card1} width={200} height={200} alt="card1" />  
                        <div className='card-text'>
                            <h2>Высокий заработок</h2>
                            <p>Работа в нашей студии предоставляет возможность получить стабильный доход, значительно превышающий среднюю зарплату в других сферах. Мы предлагаем выгодные условия выплат, бонусы за успешную работу и гарантируем прозрачность расчётов. Ваш доход зависит только от вашего желания и времени, которое вы готовы уделить работе.</p>
                        </div> 
                    </div>
                    <div className='card second'>
                        <div className='card-text'>
                            <h2>Комфортные условия</h2>
                            <p>Мы позаботились о том, чтобы каждая деталь вашей работы была удобной. Наша команда помогает создать максимальный уют в комнате, а также поможет с настройкой техники для твоей работы. Вы сможете работать в комфортной обстановке, не отвлекаясь на мелочи, а наши специалисты всегда готовы помочь с техническими или организационными вопросами.</p>    
                        </div>
                        <Image src={card2} width={250} height={250} alt="card1" />
                    </div>
                    <div className='card third'>
                        <Image src={card3} width={200} height={200} alt="card1" />
                        <div className='card-text'>
                            <h2>Гибкий график</h2>
                            <p>Забудьте о стандартном рабочем времени! У нас вы сами управляете своим расписанием. Вы можете выбрать подходящее время для работы, совмещая её с учёбой, семьёй или другими делами. Наши администраторы помогут составить оптимальный график, чтобы вы работали эффективно и комфортно.</p>
                        </div>
                    </div>
                    <div className='card fourth'>
                         <div className='card-text'>
                            <h2>Полная анонимность</h2>
                            <p>Мы понимаем важность защиты личной информации. В нашей студии реализована строгая система конфиденциальности: ваши данные надёжно защищены, а работа полностью анонимна. Вы сможете чувствовать себя спокойно и уверенно, зная, что ваша безопасность – наш главный приоритет.</p>
                        </div>
                        <Image src={card4} width={200} height={200} alt="card1" />
                       
                    </div>
                </div>
                <div className='preimushestva-mobile-slider'>
                <Swiper
                spaceBetween={30}
                loop = {true}
                centeredSlides = {true}
                navigation
                slidesPerView={'auto'}
                modules={[Navigation, Pagination]}
                >
                <SwiperSlide className="mobile-slide mobile-first">
                     <div className='card first'>
                        <Image src={card1} width={200} height={200} alt="card1" />  
                        <div className='card-text'>
                            <h2>Высокий заработок</h2>
                            <p>Работа в нашей студии предоставляет возможность получить стабильный доход, значительно превышающий среднюю зарплату в других сферах. Мы предлагаем выгодные условия выплат, бонусы за успешную работу и гарантируем прозрачность расчётов. Ваш доход зависит только от вашего желания и времени, которое вы готовы уделить работе.</p>
                        </div> 
                    </div>
                </SwiperSlide>
                <SwiperSlide className="mobile-slide mobile-second">
                    <div className='card second'>
                        <div className='card-text'>
                            <h2>Комфортные условия</h2>
                            <p>Мы позаботились о том, чтобы каждая деталь вашей работы была удобной. Наша команда помогает создать максимальный уют в комнате, а также поможет с настройкой техники для твоей работы. Вы сможете работать в комфортной обстановке, не отвлекаясь на мелочи, а наши специалисты всегда готовы помочь с техническими или организационными вопросами.</p>    
                        </div>
                        <Image src={card2} width={250} height={250} alt="card1" />
                    </div>
                </SwiperSlide>
                <SwiperSlide className="mobile-slide mobile-third">
                    <div className='card third'>
                        <Image src={card3} width={200} height={200} alt="card1" />
                        <div className='card-text'>
                            <h2>Гибкий график</h2>
                            <p>Забудьте о стандартном рабочем времени! У нас вы сами управляете своим расписанием. Вы можете выбрать подходящее время для работы, совмещая её с учёбой, семьёй или другими делами. Наши администраторы помогут составить оптимальный график, чтобы вы работали эффективно и комфортно.</p>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="mobile-slide mobile-fourth">
                    <div className='card fourth'>
                         <div className='card-text'>
                            <h2>Полная анонимность</h2>
                            <p>Мы понимаем важность защиты личной информации. В нашей студии реализована строгая система конфиденциальности: ваши данные надёжно защищены, а работа полностью анонимна. Вы сможете чувствовать себя спокойно и уверенно, зная, что ваша безопасность – наш главный приоритет.</p>
                        </div>
                        <Image src={card4} width={200} height={200} alt="card1" />
                    </div>
                </SwiperSlide>
                </Swiper>
                </div>
            </div>
        </>
    )
}

export default Preimushestva