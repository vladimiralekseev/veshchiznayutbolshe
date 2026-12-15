import { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Outlet,
} from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import FormatsPage from './pages/FormatsPage.jsx';
import ContactsPage from './pages/ContactsPage.jsx';
import LinksBioPage from './pages/LinksBioPage.jsx';

function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="navbar">
        <div className="nav-inner">
          <Link to="/" className="nav-brand" onClick={closeMenu}>
            <img src="/avatar.png" alt="ВЗБ" className="nav-logo" />
            <span>ВЕЩИ ЗНАЮТ БОЛЬШЕ</span>
          </Link>

          <button
            className="burger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Открыть меню"
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <NavLink to="/" end onClick={closeMenu}>Главная</NavLink>
            <NavLink to="/formats" onClick={closeMenu}>Форматы и цены</NavLink>
            <NavLink to="/contacts" onClick={closeMenu}>На связи</NavLink>
            <Link to="/links" className="nav-cta" onClick={closeMenu}>
              Все ссылки 🔥
            </Link>
          </nav>
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>© {new Date().getFullYear()} Вещи Знают Больше • Все права защищены</div>
          <div className="footer-nav">
            <Link to="/links">Страница для соцсетей (/links)</Link>
            <Link to="/contacts">Сотрудничество</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/formats" element={<FormatsPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
        </Route>
        <Route path="/links" element={<LinksBioPage />} />
      </Routes>
    </BrowserRouter>
  );
}
