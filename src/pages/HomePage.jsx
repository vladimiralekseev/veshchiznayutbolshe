import { Link } from 'react-router-dom';

const TAGS = ['🔍 Разоблачения', '💡 Факты', '🎯 Тайны', '🔒 Секреты'];

export default function HomePage() {
  return (
    <div className="page-container">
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
            Медиапроект, где привычные предметы, еда и гаджеты оживают, чтобы рассказать правду о качестве товаров, скрытых функциях и маркетинговых уловках.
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
          <span className="stat-num">3D / AI</span>
          <span className="stat-label">Уникальный визуальный стиль персонажей</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">4 площадки</span>
          <span className="stat-label">TikTok, YouTube Shorts, Instagram Reels, Telegram</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">100%</span>
          <span className="stat-label">Нативная подача без скучной рекламы</span>
        </div>
      </section>
    </div>
  );
}
