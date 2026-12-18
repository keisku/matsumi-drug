import { renderToString } from 'react-dom/server';
import { blogArticles } from './components/blog/articles';
import { loadPage, normalizePagePath, staticPaths } from './sitePages';
import { blogArticleHref } from './siteLinks';

export const pagePaths = [...staticPaths, ...blogArticles.map(({ slug }) => normalizePagePath(blogArticleHref(slug)))];

const year = new Date().getFullYear();

export async function renderPage(path: string) {
  const page = await loadPage(path, year);
  if (!page) throw new Error(`Cannot render ${path}`);
  return {
    entry: page.entry,
    markup: renderToString(<div id="root" data-page={path} data-year={year}>{page.content}</div>),
  };
}
