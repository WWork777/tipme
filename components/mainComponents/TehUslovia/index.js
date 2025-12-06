import './style.scss'
import Image from 'next/image'
import img1 from './img1.png'
import img2 from './img2.png'
import img3 from './img3.png'

const TehUslovia = () => {
    return(
        <>
            <div className='tehuslovia' id='uslovia'>
                <h1>Технические <span>условия</span></h1>
                <div className='cirlce'>
                    <div className='circle-one'></div>
                    <div className='circle-two'></div>
                    <div className='circle-three'></div>
                </div>
                <div className='grid'>
                    <div className='row row-one'>
                        <div className='savisit-card row-one-left'>
                            <div className='row-one-left-text'>
                                <h2>Вариативность работы</h2>
                                <p>Мобильный стриминг</p>
                                <p>Стриминг с компьютера</p>
                                <p>Стриминг в VR</p>
                            </div>
                            <div className='row-one-left-image'>
                                <Image src={img1} alt='img1' width={370} height={370}></Image>
                            </div>
                        </div>
                        <div className='savisit-card row-one-right'>
                            <div className='row-one-right-text'>
                                <h2>Тех. поддержка</h2>
                            </div>
                            <div className='row-one-right-image'>
                                <Image src={img2} alt='img1' width={250} height={200}></Image>
                            </div>
                        </div>
                    </div>
                    <div className='row row-two'>
                        <div className='savisit-card row-two-left'>
                            <h2>Помощь в оформлении</h2>
                            <p>Помощь в дизайнерском оформлении комнаты для стрима.</p>
                            <p>Подбор света, игрушек и тд.</p>
                        </div>
                        <div className='savisit-card row-two-right'>
                            <div className='row-two-right-text'>
                                <h2>Система обучения от Топ модели</h2>
                                <p>Для каждой модели по ведению стримов с любых устройств.</p>
                                <p>Бесплатное обучение</p>
                                <p>Быстро от 1 дня</p>
                            </div>
                            <div className='row-two-right-image'>
                                <Image src={img3} alt='img1' width={350} height={300}></Image>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default TehUslovia