export default function ContactsPage() {
  const tgUrl = 'https://t.me' + '/VeshchiZnayutBolshe';
  const igUrl = 'https://instagram.com' + '/veshchiznayutbolshe/';

  return (
    <div className="page-container narrow-page">
      <div className="section-header">
        <h1 className="page-title">На связи</h1>
        <p className="page-subtitle">
          По вопросам рекламы, бартера, создания роликов и разработки сайтов пишите напрямую
        </p>
      </div>

      <div className="links">
        <a
          href={tgUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn b-tg"
        >
          <div className="b-left">
            <span className="ico">✈️</span>
            <div>
              <span className="b-title">Написать в Telegram</span>
              <span className="b-desc">Самый быстрый ответ • @VeshchiZnayutBolshe</span>
            </div>
          </div>
          <span className="arr">➔</span>
        </a>

        <a
          href={igUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn b-ig"
        >
          <div className="b-left">
            <span className="ico">📸</span>
            <div>
              <span className="b-title">Direct в Instagram</span>
              <span className="b-desc">@veshchiznayutbolshe</span>
            </div>
          </div>
          <span className="arr">➔</span>
        </a>
      </div>

      <div className="info-box">
        <h3>Как быстрее получить расчет?</h3>
        <p>
          Укажите в сообщении ссылку на ваш товар или сайт, желаемый формат (обзор в канале или ролик под ключ) и ориентировочные сроки запуска.
        </p>
      </div>
    </div>
  );
}
