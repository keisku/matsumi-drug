import { useState, useEffect } from 'react';
import './Header.css';
import { LINE_URL } from '../constants';
import { openContactForm } from '../utils/openContactForm';

export function Header({ isHome }: { isHome: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const homeHref = isHome ? '' : '/';

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="header__container container">
        <a href={isHome ? '#top' : '/'} className="header__logo" onClick={closeMenu}>
          <img
            src={`${import.meta.env.BASE_URL}images/logo.png`}
            alt="まつみ薬局"
            width={330}
            height={70}
            className="header__logo-image"
          />
        </a>

        <div className="header__right">
        <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__nav-list">
            <li>
              <a href="/about/" className="header__nav-link" onClick={closeMenu}>
                まつみ薬局について
              </a>
            </li>
            <li>
              <a href={`${homeHref}#step`} onClick={closeMenu} className="header__nav-link">
                ご相談の流れ
              </a>
            </li>
            <li>
              <a href="/catalog/" className="header__nav-link" onClick={closeMenu}>
                取扱商品
              </a>
            </li>
            <li>
              <a href="/blog/" className="header__nav-link" onClick={closeMenu}>
                ブログ
              </a>
            </li>
            <li>
              <a href={`${homeHref}#access`} onClick={closeMenu} className="header__nav-link">
                アクセス
              </a>
            </li>
            <li className="header__nav-search-item">
              <a href="/catalog/?search=1" onClick={closeMenu} className="header__nav-link">
                検索
              </a>
            </li>
            <li>
              <button onClick={openContactForm} className="header__nav-cta">
                お問い合わせ
              </button>
            </li>
            <li>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="header__line">
                <img src="https://scdn.line-apps.com/n/line_add_friends/btn/ja.png" alt="友だち追加" width={232} height={72} />
              </a>
            </li>
          </ul>
        </nav>

        <a
          href="/catalog/?search=1"
          onClick={closeMenu}
          className="header__search-btn"
          aria-label="商品を検索"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.65" y2="16.65" />
          </svg>
          <span className="header__search-label">検索</span>
        </a>

        <button
          className={`header__menu-toggle ${isMenuOpen ? 'header__menu-toggle--open' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="メニューを開く"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="header__overlay" onClick={closeMenu} />
      )}
    </header>
  );
}
