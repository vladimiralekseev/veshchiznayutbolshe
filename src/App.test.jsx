import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import App from './App.jsx';

afterEach(() => {
  cleanup();
});

const renderRoute = (route) => {
  window.history.pushState({}, '', route);
  return render(<App />);
};

describe('Сайт «Вещи Знают Больше»', () => {
  it('1. Главная страница (/) рендерится и содержит навигацию', () => {
    renderRoute('/');
    expect(screen.getAllByText(/ВЕЩИ/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Форматы и цены/i)).toBeTruthy();
    expect(screen.getByText(/На связи/i)).toBeTruthy();
    expect(document.title).toContain('Вещи Знают Больше');
  });

  it('2. Страница форматов (/formats) отображает все услуги', () => {
    renderRoute('/formats');
    expect(screen.getByText(/Форматы и сотрудничество/i)).toBeTruthy();
    expect(screen.getByText(/Нативный 3D-обзор товара/i)).toBeTruthy();
    expect(screen.getByText(/Создание 3D \/ AI-роликов/i)).toBeTruthy();
    expect(screen.getByText(/Сайты и лендинги под ключ/i)).toBeTruthy();
  });

  it('3. Страница контактов (/contacts) имеет полные ссылки на профили', () => {
    renderRoute('/contacts');
    const links = screen.getAllByRole('link');
    const hrefs = links.map((link) => link.getAttribute('href') || '');

    expect(hrefs.some((h) => h.includes('/VeshchiZnayutBolshe'))).toBe(true);
    expect(hrefs.some((h) => h.includes('/veshchiznayutbolshe/'))).toBe(true);
  });

  it('4. Страница ссылок (/links) содержит все 5 кнопок и ссылки не обрезаны', () => {
    renderRoute('/links');
    const links = screen.getAllByRole('link');
    const hrefs = links.map((link) => link.getAttribute('href') || '');

    // Проверяем, что каждая ссылка ведет на конкретный профиль/витрину, а не на корень домена
    expect(hrefs.some((h) => h.includes('/k/eqtvk69ilvb'))).toBe(true);
    expect(hrefs.some((h) => h.includes('/@veshchiznayutbolshe'))).toBe(true);
    expect(hrefs.some((h) => h.includes('/VeshchiZnayutBolshe'))).toBe(true);
    expect(hrefs.some((h) => h.includes('/@Things_Know_More'))).toBe(true);
    expect(hrefs.some((h) => h.includes('/veshchiznayutbolshe/'))).toBe(true);
  });
});
