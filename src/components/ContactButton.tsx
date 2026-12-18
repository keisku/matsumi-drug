import { GOOGLE_FORM_URL } from '../constants';

export function ContactButton({ className }: { className: string }) {
  return (
    <button type="button" className={className} onClick={() => window.open(GOOGLE_FORM_URL, '_blank', 'noopener,noreferrer')}>
      お問い合わせ
    </button>
  );
}
