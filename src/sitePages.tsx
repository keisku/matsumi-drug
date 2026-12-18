import type { ComponentType } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { homeSections, sitePaths } from './siteLinks';

const staticPages: Record<string, string> = {
  [sitePaths.home]: '/src/components/HomePage.tsx',
  [sitePaths.about]: '/src/components/AboutPage.tsx',
  [sitePaths.catalog]: '/src/components/Catalog.tsx',
  [sitePaths.kyushin]: '/src/components/products/KyushinKannouganki.tsx',
  [sitePaths.yakuken]: '/src/components/products/YakukenBiorinck.tsx',
  [sitePaths.yakukenBCEx]: '/src/components/products/YakukenBiorinckBCEx.tsx',
  [sitePaths.blog]: '/src/components/blog/BlogList.tsx',
};

const articleModule = '/src/components/blog/BlogArticle.tsx';
const pageComponents = import.meta.glob<ComponentType<{ slug: string }>>([
  '/src/components/{HomePage,AboutPage,Catalog}.tsx',
  '/src/components/products/{KyushinKannouganki,YakukenBiorinck,YakukenBiorinckBCEx}.tsx',
  '/src/components/blog/{BlogList,BlogArticle}.tsx',
], { import: 'default' });

export function normalizePagePath(pathname: string) {
  return pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || sitePaths.home;
}

export const staticPaths = Object.keys(staticPages).map(normalizePagePath);

export async function loadPage(pathname: string, copyrightYear: number) {
  const path = normalizePagePath(pathname);
  const isHome = path === sitePaths.home;
  const slug = path.startsWith(sitePaths.blog) ? path.slice(sitePaths.blog.length) : '';
  const entry = staticPages[isHome ? path : `${path}/`] ?? (slug && !slug.includes('/') ? articleModule : undefined);
  if (!entry) return null;

  const load = pageComponents[entry];
  if (!load) throw new Error(`No component for ${entry}`);
  const Page = await load();
  return {
    entry: entry.slice(1),
    content: (
      <>
        <Header isHome={isHome} />
        <main id={homeSections.top}><Page slug={slug} /></main>
        <Footer isHome={isHome} year={copyrightYear} />
      </>
    ),
  };
}
