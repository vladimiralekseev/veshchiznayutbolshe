import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';

const FORMATS_LIST = [
  {
    id: 'integration',
    badge: 'ХИТ ПРОДАЖ 🔥',
    title: 'Нативный 3D-обзор товара',
    price: 'по запросу',
    desc: 'Ваш продукт становится главным героем ролика «Вещи Знают Больше» с озвучкой, юмором и размещением в TikTok, Reels и Shorts.',
    features: [
      'Сценарий и юмористическая подача под ваш бренд',
      'Публикация сразу на 3 площадках (TikTok, IG, YT)',
      'Закрепленная ссылка в витрине и описании',
    ],
    btnClass: 'b-temu',
  },
  {
    id: 'production',
    badge: 'ПОД КЛЮЧ',
    title: 'Создание 3D / AI-роликов',
    price: 'по запросу',
    desc: 'Производство вирусных вертикальных видео в стиле «говорящих вещей» для вашего коммерческого аккаунта или бренда.',
    features: [
      'Генерация персонажей, анимация и монтаж',
      'Профессиональная озвучка и саунд-дизайн',
      'Адаптация под алгоритмы удержания внимания',
    ],
    btnClass: 'b-yt',
  },
  {
    id: 'web',
    badge: 'IT & WEB',
    title: 'Сайты и лендинги под ключ',
    price: 'по запросу',
    desc: 'Разработка быстрых современных сайтов, страниц-визиток для соцсетей и веб-приложений.',
    features: [
      'Адаптивный дизайн под смартфоны и ПК',
      'Высокая скорость загрузки и SEO-оптимизация',
      'Размещение на облачном хостинге с SSL',
    ],
    btnClass: 'b-ig',
  },
];

export default function FormatsPage() {
  return (
    <div className="page-container">
        <Seo
        title="Услуги и форматы: создание контента, лендинги и соцсети под ключ — ВЗБ"
        description="Заказать создание 3D/AI-роликов, разработку продающего лендинга или упаковку соцсетей под ключ. Нативные обзоры товаров и производство контента для бизнеса."
        path="/formats"
      />
      <div className="section-header">
        <h1 className="page-title">Форматы и сотрудничество</h1>
        <p className="page-subtitle">
          Выберите подходящий формат интеграции или производства контента под ваши задачи
        </p>
      </div>

      <div className="cards-grid">
        {FORMATS_LIST.map((item) => (
          <article key={item.id} className="format-card">
            <span className="card-badge">{item.badge}</span>
            <h2 className="card-title">{item.title}</h2>
            <div className="card-price">{item.price}</div>
            <p className="card-desc">{item.desc}</p>
            <ul className="card-features">
              {item.features.map((feat, idx) => (
                <li key={idx}>✓ {feat}</li>
              ))}
            </ul>
            <Link to="/contacts" className={`btn ${item.btnClass} card-btn`}>
              <span>Обсудить проект</span>
              <span className="arr">➔</span>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
