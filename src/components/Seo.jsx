import { useEffect } from 'react';

const SITE_URL = 'https://vzb.a-hub.workers.dev';

export default function Seo({ title, description, path = '/' }) {
  useEffect(() => {
    const fullUrl = SITE_URL + path;

    // 1. Обновляем заголовок вкладки
    document.title = title;

    // Вспомогательная функция для обновления или создания meta-тегов
    const setMeta = (selector, attrName, attrValue, content) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Обновляем стандартное описание и Open Graph
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', fullUrl);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    // 3. Обновляем каноническую ссылку (canonical)
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);
  }, [title, description, path]);

  return null;
}
