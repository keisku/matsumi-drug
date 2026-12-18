import { LINE_URL } from '../constants';
import { homeSections, primaryLinks, sitePaths } from '../siteLinks';

interface BrandedLinkProps {
  className: string;
  isHome: boolean;
  imageClassName: string;
  onClick?: () => void;
}

export function SiteLogo({ className, isHome, imageClassName, onClick }: BrandedLinkProps) {
  return (
    <a href={isHome ? `#${homeSections.top}` : sitePaths.home} className={className} onClick={onClick}>
      <img
        src={`${import.meta.env.BASE_URL}images/logo.png`}
        alt="まつみ薬局"
        width={330}
        height={70}
        className={imageClassName}
      />
    </a>
  );
}

export function LineFriendLink({ className }: { className: string }) {
  return (
    <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className={className}>
      <img
        src="https://scdn.line-apps.com/n/line_add_friends/btn/ja.png"
        alt="友だち追加"
        width={232}
        height={72}
      />
    </a>
  );
}

interface MainNavLinksProps {
  isHome: boolean;
  linkClassName?: string;
  onClick?: () => void;
}

export function MainNavLinks({ isHome, linkClassName, onClick }: MainNavLinksProps) {
  return primaryLinks.map(({ href, label }) => (
    <li key={href}>
      <a href={isHome && href.startsWith('/#') ? href.slice(1) : href} className={linkClassName} onClick={onClick}>
        {label}
      </a>
    </li>
  ));
}
