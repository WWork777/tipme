import './style.scss'
import Link from 'next/link'
const Sochi = () => {
    return (
        <div className='sochi'>
            <h1 className='sochi-title-mian'>Открытие новой студии в <span>Сочи</span></h1>
            <div className='sochi-text-main'>
                <p>Мы с радостью объявляем об открытии новой студии Tipme Studio в самом сердце города Сочи, и, конечно же, мы привезли с собой наш самый важный принцип — заботу о каждой модели, ведь мы самая заботливая студия в России. В Tipme Studio мы не просто работаем, мы создаем атмосферу доверия, комфорта и поддержки, где каждый чувствует себя ценным и важным. </p>
            </div>
            <button className='sochi-button'><Link href='/sochi'>Подробнее</Link></button>
        </div>
    )
}

export default Sochi