import type { ComponentType } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';

const staticPages: Record<string, string> = {
  '/': '/src/components/HomePage.tsx',
  '/about': '/src/components/AboutPage.tsx',
  '/catalog': '/src/components/Catalog.tsx',
  '/products/kyushin-kannouganki': '/src/components/products/KyushinKannouganki.tsx',
  '/products/yakuken-biorinck': '/src/components/products/YakukenBiorinck.tsx',
  '/products/yakuken-biorinck-bcex': '/src/components/products/YakukenBiorinckBCEx.tsx',
  '/blog': '/src/components/blog/BlogList.tsx',
};

const articleModule = '/src/components/blog/BlogArticle.tsx';
const pageComponents = import.meta.glob<ComponentType<{ slug: string }>>([
  '/src/components/{HomePage,AboutPage,Catalog}.tsx',
  '/src/components/products/{KyushinKannouganki,YakukenBiorinck,YakukenBiorinckBCEx}.tsx',
  '/src/components/blog/{BlogList,BlogArticle}.tsx',
], { import: 'default' });

export const staticPaths = Object.keys(staticPages);

export function normalizePagePath(pathname: string) {
  return pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
}

export async function loadPage(pathname: string, copyrightYear: number) {
  const path = normalizePagePath(pathname);
  const slug = path.startsWith('/blog/') ? path.slice('/blog/'.length) : '';
  const entry = staticPages[path] ?? (slug && !slug.includes('/') ? articleModule : undefined);
  if (!entry) return null;

  const load = pageComponents[entry];
  if (!load) throw new Error(`No component for ${entry}`);
  const Page = await load();
  const isHome = path === '/';
  return {
    entry: entry.slice(1),
    content: (
      <>
        <Header isHome={isHome} />
        <main id="top"><Page slug={slug} /></main>
        <Footer isHome={isHome} year={copyrightYear} />
      </>
    ),
  };
}
