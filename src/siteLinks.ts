export const sitePaths = {
  home: '/',
  about: '/about/',
  catalog: '/catalog/',
  blog: '/blog/',
  kyushin: '/products/kyushin-kannouganki/',
  yakuken: '/products/yakuken-biorinck/',
  yakukenBCEx: '/products/yakuken-biorinck-bcex/',
} as const;

export const homeSections = {
  top: 'top',
  consultation: 'step',
  access: 'access',
} as const;

export const searchParameter = 'search';
export const catalogSearchHref = `${sitePaths.catalog}?${searchParameter}=1`;

export const primaryLinks = [
  { href: sitePaths.about, label: 'まつみ薬局について' },
  { href: `/#${homeSections.consultation}`, label: 'ご相談の流れ' },
  { href: sitePaths.catalog, label: '取扱商品' },
  { href: sitePaths.blog, label: 'ブログ' },
  { href: `/#${homeSections.access}`, label: 'アクセス' },
];

export function blogArticleHref(slug: string) {
  return `${sitePaths.blog}${slug}/`;
}
