import { useState } from 'react';

const LINKS = [
  {
    id: 'temu',
    title: 'Товары из видео',
    desc: 'Все гаджеты, находки и спасатели из роликов',
    url: 'https://temu.to/k/eqtvk69ilvb',
    icon: '🛍️',
    styleClass: 'b-temu',
    badge: 'ТОП НАХОДКИ 🔥',
    isSponsored: true,
  },
  {
    id: 'tg',
    title: 'Telegram-канал',
    desc: 'Жёстко, смешно и по делу • @VeshchiZnayutBolshe',
    url: 'https://t.me',
    icon: '✈️',
    styleClass: 'b-tg',
  },
  {
    id: 'yt',
    title: 'YouTube — Полные тесты',
    desc: 'Большие разоблачения и обзоры',
    url: 'https://youtube.com',
    icon: '▶️',
    styleClass: 'b-yt',
  },
  {
    id: 'ig',
    title: 'Instagram — 3D-обзоры',
    desc: 'Рилсы и закулисье проекта',
    url: 'https://instagram.com',
    icon: '📸',
    styleClass: 'b-ig',
  },
  {
    id: 'tt',
    title: 'TikTok — Секреты еды и техники',
    desc: '@veshchiznayutbolshe',
    url: 'https://tiktok.com',
    icon: '🎵',
    styleClass: 'b-tt',
  },
];

const TAGS = ['🔍 Разоблачения', '💡 Факты', '🎯 Тайны', '🔒 Секреты'];

function LinkButton({ item }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel={item.isSponsored ? 'noopener noreferrer nofollow sponsored' : 'noopener noreferrer'}
      className={`btn ${item.styleClass}`}
      aria-label={`${item.title} — ${item.desc}`}
    >
      {item.badge && <span className="btn-badge">{item.badge}</span>}
      <div className="b-left">
        <span className="ico" aria-hidden="true">{item.icon}</span>
        <div>
          <span className="b-title">{item.title}</span>
          <span className="b-desc">{item.desc}</span>
        </div>
      </div>
      <span className="arr" aria-hidden="true">➔</span>
    </a>
  );
}

export default function App() {
  const [imgError, setImgError] = useState(false);

  return (
    <main className="wrap">
      <header className="head-section">
        <div className="head">
          <div className="sticker st-l">Я видел всё!</div>
          <div className="ava">
            {!imgError ? (
              <img
                src="/avatar.png"
                alt="Логотип канала Вещи Знают Больше"
                width="130"
                height="130"
                onError={() => setImgError(true)}
              />
            ) : (
              <span role="img" aria-label="Луковица">🧅</span>
            )}
          </div>
          <div className="sticker st-r">Я знаю правду!</div>
        </div>

        <h1 className="titles">
          <span className="t1">ВЕЩИ</span>
          <span className="t2">ЗНАЮТ</span>
          <span className="t3">БОЛЬШЕ</span>
          <span className="sub">Говорящие вещи раскрывают секреты 🤫</span>
        </h1>
      </header>

      <section className="tags" aria-label="Рубрики канала">
        {TAGS.map((tag, index) => (
          <span key={index} className="tag">
            {tag}
          </span>
        ))}
      </section>

      <nav className="links" aria-label="Официальные ссылки и товары">
        {LINKS.map((link) => (
          <LinkButton key={link.id} item={link} />
        ))}
      </nav>

      <footer className="foot">
        © {new Date().getFullYear()} Вещи Знают Больше • Все права защищены
      </footer>
    </main>
  );
}
