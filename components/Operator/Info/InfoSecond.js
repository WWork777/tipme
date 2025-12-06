import "./style.scss";
import Link from "next/link";

const InfoSecond = () => {
  return (
    <div className="info">
      <div className="info-text second">
        <div className="info-text-second">
          <h3>Обязанности</h3>
          <ul>
            <li>
              Ведение приватной текстовой переписки с клиентами в рамках
              установленных правил и формата платформы.
            </li>
            <li>
              Создание и поддержание игривой, флиртующей атмосферы в общении,
              направленной на удовлетворение потребностей клиента.
            </li>
            <li>
              Разработка и исполнение ролевых сценариев по запросу клиента, с
              учетом его пожеланий и границ.
            </li>
            <li>
              Активное привлечение и удержание внимания клиентов с целью
              увеличения продолжительности и качества сессий общения.
            </li>
          </ul>
          <h3>Условия работы</h3>
          <ul>
            <li>Работа дистанционно. Дистанционный формат работы.</li>
          </ul>
          <p>
            Для полного ознакомления с вакансией, можете прочитать нашу статью
          </p>
        </div>
        <div className="operator-card-info">
          <div className="operator-card-info-image">
            <img src={`/blog/2.jpg`} width={1920} height={1080} />
          </div>
          <div className="operator-card-info-title">
            <h2>
              Работа секстером онлайн. Удаленная работа в эротическом чате
            </h2>
          </div>
          <div className="operator-card-info-description">
            <p>
              Узнайте о профессии секстера: удаленная работа с высоким доходом и
              свободным графиком | Tipmestudio
            </p>
          </div>
          <div className="operator-card-info-button">
            <Link href={`/blog/vacancy-sexter-tipmestudio`}>
              <button>Читать</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoSecond;
