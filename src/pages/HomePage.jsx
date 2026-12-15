import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';

const TAGS = ['🔍 Разоблачения', '💡 Факты', '🎯 Тайны', '🔒 Секреты'];

export default function HomePage() {
  return (
    <div className="page-container">
        <Seo
        title="Вещи Знают Больше — Контент-продакшн, разработка лендингов и соцсети под ключ"
        description="Создаем вирусный 3D/AI-контент для TikTok, Reels и Shorts, разрабатываем быстрые лендинги и упаковываем социальные сети под ключ для бизнеса и брендов."
        path="/"
      />
      <section className="hero-grid">
        <div className="hero-text">
          <div className="tags left-align">
            {TAGS.map((tag, i) => (
              <span key={i} className="tag">{tag}</span>
            ))}
          </div>
          <h1 className="hero-title">
            <span className="t1">ВЕЩИ</span>{' '}
            <span className="t2">ЗНАЮТ</span>{' '}
            <span className="t3">БОЛЬШЕ</span>
          </h1>
          <p className="hero-lead">
            Медиапроект и продакшн полного цикла: создаём вирусный 3D/AI-контент для соцсетей, разрабатываем быстрые современные лендинги и упаковываем каналы под ключ для брендов и экспертов.
          </p>
          <div className="hero-actions">
            <Link to="/links" className="btn b-temu hero-btn">
              <span>🛍️ Товары из видео и соцсети</span>
              <span className="arr">➔</span>
            </Link>
            <Link to="/formats" className="btn b-tt hero-btn">
              <span>🎬 Форматы сотрудничества</span>
              <span className="arr">➔</span>
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="head big-head">
            <div className="sticker st-l">Я видел всё!</div>
            <div className="ava big-ava">
              <img src="/avatar.png" alt="Вещи Знают Больше" />
            </div>
            <div className="sticker st-r">Я знаю правду!</div>
          </div>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-num">3D / AI Видео</span>
          <span className="stat-label">Создание роликов под ключ для TikTok, Reels и Shorts</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">Web & Лендинги</span>
          <span className="stat-label">Разработка быстрых сайтов, витрин и страниц мультиссылок</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">Соцсети под ключ</span>
          <span className="stat-label">Упаковка профиля, сценарии, монтаж и нативные интеграции</span>
        </div>
      </section>
    </div>
  );
}
