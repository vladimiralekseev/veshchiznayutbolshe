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
  },
  {
    id: 'tg',
    title: 'Telegram-канал',
    desc: 'Жёстко, смешно и по делу • @VeshchiZnayutBolshe',
    url: 'https://t.me/VeshchiZnayutBolshe',
    icon: '✈️',
    styleClass: 'b-tg',
  },
  {
    id: 'yt',
    title: 'YouTube — Полные тесты',
    desc: 'Большие разоблачения и обзоры',
    url: 'https://www.youtube.com/@Things_Know_More',
    icon: '▶️',
    styleClass: 'b-yt',
  },
  {
    id: 'ig',
    title: 'Instagram — 3D-обзоры',
    desc: 'Рилсы и закулисье проекта',
    url: 'https://www.instagram.com/veshchiznayutbolshe/',
    icon: '📸',
    styleClass: 'b-ig',
  },
  {
    id: 'tt',
    title: 'TikTok — Секреты еды и техники',
    desc: '@veshchiznayutbolshe',
    url: 'https://www.tiktok.com/@veshchiznayutbolshe',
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
      rel="noopener noreferrer"
      className={`btn ${item.styleClass}`}
    >
      {item.badge && <span className="btn-badge">{item.badge}</span>}
      <div className="b-left">
        <span className="ico">{item.icon}</span>
        <div>
          <span className="b-title">{item.title}</span>
          <span className="b-desc">{item.desc}</span>
        </div>
      </div>
      <span className="arr">➔</span>
    </a>
  );
}

export default function App() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="wrap">
      <div className="head">
        <div className="sticker st-l">Я видел всё!</div>
        <div className="ava">
          {!imgError ? (
            <img
              src="/avatar.png"
              alt="Вещи Знают Больше"
              onError={() => setImgError(true)}
            />
          ) : (
            <span>🧅</span>
          )}
        </div>
        <div className="sticker st-r">Я знаю правду!</div>
      </div>

      <div className="titles">
        <div className="t1">ВЕЩИ</div>
        <div className="t2">ЗНАЮТ</div>
        <div className="t3">БОЛЬШЕ</div>
        <div className="sub">Говорящие вещи раскрывают секреты 🤫</div>
      </div>

      <div className="tags">
        {TAGS.map((tag, index) => (
          <span key={index} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="links">
        {LINKS.map((link) => (
          <LinkButton key={link.id} item={link} />
        ))}
      </div>

      <div className="foot">
        © {new Date().getFullYear()} Вещи Знают Больше • Все права защищены
      </div>
    </div>
  );
}
