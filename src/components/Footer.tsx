import './Footer.css';
import { LINE_URL, PHONE_NUMBER } from '../constants';
import { openContactForm } from '../utils/openContactForm';

export function Footer({ isHome, year }: { isHome: boolean; year: number }) {
  const homeHref = isHome ? '' : '/';

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__brand">
            <a href={isHome ? '#top' : '/'} className="footer__logo">
              <img
                src={`${import.meta.env.BASE_URL}images/logo.png`}
                alt="まつみ薬局"
                width={330}
                height={70}
                className="footer__logo-image"
              />
            </a>
            <p className="footer__tagline">
              女性専門漢方相談、不妊の悩みなら、<br />
              昭和58年創業、京都府南丹市のまつみ薬局
            </p>
          </div>

          <div className="footer__links">
            <ul className="footer__links-list">
              <li><a href="/about/">まつみ薬局について</a></li>
              <li><a href={`${homeHref}#step`}>ご相談の流れ</a></li>
              <li><a href="/catalog/">取扱商品</a></li>
              <li><a href="/blog/">ブログ</a></li>
              <li><a href={`${homeHref}#access`}>アクセス</a></li>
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
              <button onClick={openContactForm} className="footer__cta">
                お問い合わせ
              </button>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="footer__line">
                <img src="https://scdn.line-apps.com/n/line_add_friends/btn/ja.png" alt="友だち追加" width={232} height={72} />
              </a>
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
