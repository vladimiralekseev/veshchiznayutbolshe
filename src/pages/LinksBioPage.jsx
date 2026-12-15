import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';

const BIO_LINKS = [
  {
    id: 'temu',
    title: 'Товары из видео',
    desc: 'Все гаджеты, находки и спасатели из роликов',
    url: 'https://temu.to' + '/k/eqtvk69ilvb',
    icon: '🛍️',
    styleClass: 'b-temu',
    badge: 'ТОП НАХОДКИ 🔥',
    isSponsored: true,
  },
  {
    id: 'tt',
    title: 'TikTok — Секреты еды и техники',
    desc: '@veshchiznayutbolshe',
    url: 'https://tiktok.com' + '/@veshchiznayutbolshe',
    icon: '🎵',
    styleClass: 'b-tt',
  },
  {
    id: 'tg',
    title: 'Telegram-канал',
    desc: 'Жёстко, смешно и по делу • @VeshchiZnayutBolshe',
    url: 'https://t.me' + '/VeshchiZnayutBolshe',
    icon: '✈️',
    styleClass: 'b-tg',
  },
  {
    id: 'yt',
    title: 'YouTube — Полные тесты',
    desc: 'Большие разоблачения и обзоры',
    url: 'https://youtube.com' + '/@Things_Know_More',
    icon: '▶️',
    styleClass: 'b-yt',
  },
  {
    id: 'ig',
    title: 'Instagram — 3D-обзоры',
    desc: 'Рилсы и закулисье проекта',
    url: 'https://instagram.com' + '/veshchiznayutbolshe/',
    icon: '📸',
    styleClass: 'b-ig',
  },
];

const TAGS = ['🔍 Разоблачения', '💡 Факты', '🎯 Тайны', '🔒 Секреты'];

export default function LinksBioPage() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="bio-page-wrapper">
      <Seo
        title="Все ссылки, кейсы и товары из видео — Вещи Знают Больше 🔥"
        description="Портфолио контент-креатора и разработчика: примеры 3D-роликов в TikTok, YouTube Shorts, Instagram Reels, связь в Telegram и подборка товаров из обзоров."
        path="/links"
      />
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
          <span className="t1">ВЕЩИ</span>
          <span className="t2">ЗНАЮТ</span>
          <span className="t3">БОЛЬШЕ</span>
          <span className="sub">Говорящие вещи раскрывают секреты 🤫</span>
        </div>

        <div className="tags">
          {TAGS.map((tag, i) => (
            <span key={i} className="tag">{tag}</span>
          ))}
        </div>

        <div className="links">
          {BIO_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel={item.isSponsored ? 'noopener noreferrer nofollow sponsored' : 'noopener noreferrer'}
              className={`btn ${item.styleClass}`}
              data-umami-event={`click-${item.id}`}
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
          ))}
        </div>

        <div className="bio-back">
          <Link to="/">← Перейти на основной сайт проекта</Link>
        </div>

        <div className="foot">
          © {new Date().getFullYear()} Вещи Знают Больше • Все права защищены
        </div>
      </div>
    </div>
  );
}
