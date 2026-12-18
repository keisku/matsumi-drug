import type { ReactNode } from 'react';
import './DetailNavigation.css';

export function DetailBreadcrumb({ href, label, current }: { href: string; label: string; current: string }) {
  return (
    <nav className="breadcrumb" aria-label="現在の位置">
      <div className="container">
        <a href={href}>{label}</a>
        <span className="breadcrumb__separator" aria-hidden="true">/</span>
        <span aria-current="page">{current}</span>
      </div>
    </nav>
  );
}

export function DetailBackLink({ href, children, spaced = false }: { href: string; children: ReactNode; spaced?: boolean }) {
  return (
    <div className={`detail-back${spaced ? ' detail-back--spaced' : ''}`}>
      <a href={href}>{children}</a>
    </div>
  );
}
