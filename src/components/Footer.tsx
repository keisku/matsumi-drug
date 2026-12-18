import './Footer.css';
import { PHONE_NUMBER } from '../constants';
import { ContactButton } from './ContactButton';
import { LineFriendLink, MainNavLinks, SiteLogo } from './SiteLinks';

export function Footer({ isHome, year }: { isHome: boolean; year: number }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__brand">
            <SiteLogo isHome={isHome} className="footer__logo" imageClassName="footer__logo-image" />
            <p className="footer__tagline">
              女性専門漢方相談、不妊の悩みなら、<br />
              昭和58年創業、京都府南丹市のまつみ薬局
            </p>
          </div>

          <div className="footer__links">
            <ul className="footer__links-list">
              <MainNavLinks isHome={isHome} />
            </ul>
          </div>

          <div className="footer__contact">
            <div className="footer__contact-info">
              <a href={`tel:${PHONE_NUMBER}`} className="footer__phone">
                TEL {PHONE_NUMBER}
              </a>
              <p className="footer__address">
                〒622-0013<br />
                京都府南丹市園部町本町120番地
              </p>
              <ContactButton className="footer__cta" />
              <LineFriendLink className="footer__line" />
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {year} まつみ薬局. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
