import { useEffect, useState } from 'react';
import './Header.css';
import { catalogSearchHref } from '../siteLinks';
import { ContactButton } from './ContactButton';
import { LineFriendLink, MainNavLinks, SiteLogo } from './SiteLinks';

export function Header({ isHome }: { isHome: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="header__container container">
        <SiteLogo isHome={isHome} className="header__logo" imageClassName="header__logo-image" onClick={closeMenu} />

        <div className="header__right">
          <nav id="site-navigation" className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
            <ul className="header__nav-list">
              <MainNavLinks isHome={isHome} linkClassName="header__nav-link" onClick={closeMenu} />
              <li className="header__nav-search-item">
                <a href={catalogSearchHref} onClick={closeMenu} className="header__nav-link">
                  検索
                </a>
              </li>
              <li><ContactButton className="header__nav-cta" /></li>
              <li><LineFriendLink className="header__line" /></li>
            </ul>
          </nav>

          <a href={catalogSearchHref} onClick={closeMenu} className="header__search-btn" aria-label="商品を検索">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.65" y2="16.65" />
            </svg>
            <span className="header__search-label">検索</span>
          </a>

          <button
            type="button"
            className="header__menu-toggle"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            aria-controls="site-navigation"
            aria-expanded={isMenuOpen}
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
