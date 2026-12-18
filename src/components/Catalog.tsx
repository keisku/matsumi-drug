import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import './Catalog.css';
import { createCatalogSearch, type CatalogSearchItem } from '../utils/catalogSearch';
import { openContactForm } from '../utils/openContactForm';

interface CatalogAnchor {
  id: string;
  previousId?: string;
}

interface Product extends CatalogAnchor {
  name: string;
  reading?: string;
  note?: string;
  detailUrl?: string;
  image?: string;
  internalUrl?: string;
}

interface ProductCategory extends CatalogAnchor {
  manufacturer: string;
  manufacturerReading: string;
  manufacturerUrl?: string;
  searchTopics?: readonly (keyof typeof manufacturerTopics)[];
  products: Product[];
}

const manufacturerTopics = {
  kampo: ['漢方', 'かんぽう'],
} as const;

const catalogData: ProductCategory[] = [
  {
    id: 'kyushin',
    manufacturer: '救心製薬株式会社',
    manufacturerReading: 'きゅうしんせいやく',
    manufacturerUrl: 'https://www.kyushin.co.jp/research/',
    searchTopics: ['kampo'],
    products: [
      {
        id: 'kyushin-kannouganki',
        name: '救心感應丸氣',
        reading: 'きゅうしんかんのうがんき',
        detailUrl: 'https://www.kyushin.co.jp/research/research03.html',
        image: 'https://www.kyushin.co.jp/research/img/kyushin_kannogan.png',
        internalUrl: '/products/kyushin-kannouganki',
      },
      {
        id: 'rikkoshin',
        name: '律鼓心',
        reading: 'りっこしん',
        detailUrl: 'https://www.kyushin.co.jp/research/research05.html',
        image: 'https://www.kyushin.co.jp/research/img/rikkoshin.png',
      },
      {
        id: 'reiosan',
        name: '霊黄参',
        reading: 'れいおうさん',
        detailUrl: 'https://www.kyushin.co.jp/research/research01.html',
        image: 'https://www.kyushin.co.jp/research/img/reiosan.png',
      },
    ],
  },
  {
    id: 'chlorella',
    manufacturer: 'クロレラ工業株式会社',
    manufacturerReading: 'くろれらこうぎょう',
    manufacturerUrl: 'https://www.chlorella.co.jp/',
    products: [
      {
        id: 'yakuken-biorinck',
        name: 'ヤクケンバイオリンク',
        reading: 'やくけんばいおりんく',
        detailUrl: 'https://www.chlorella.co.jp/business/products/yakuken/',
				image: 'https://www.chlorella.co.jp/chlo-wp/wp-content/themes/chlorella/images/products/img_products1_biorinck@2x.jpg',
        internalUrl: '/products/yakuken-biorinck',
      },
      {
        id: 'yakuken-biorinck-bcex',
        name: 'ヤクケン バイオリンクBCEx',
        reading: 'やくけんばいおりんくびーしーいーえっくす',
        detailUrl: 'https://www.chlorella.co.jp/business/products/yakuken/',
				image: 'https://www.chlorella.co.jp/chlo-wp/wp-content/themes/chlorella/images/products/img_products1_4_6.jpg',
        internalUrl: '/products/yakuken-biorinck-bcex',
      },
    ],
  },
  {
    id: 'kenpria',
    manufacturer: 'ケンプリア株式会社',
    manufacturerReading: 'けんぷりあ',
    manufacturerUrl: 'https://www.kenpria.com/',
    products: [
      {
        id: 'ichiban-namashibori-aojiru',
        name: '一番生搾り青汁',
        reading: 'いちばんなましぼりあおじる',
        note: '当店は、麦緑素研究会の有機栽培青汁を販売しています',
        detailUrl: 'https://www.kenpria.com/product/011011/',
        image: 'https://www.progreen.jp/progreen/img/photo02.jpg',
      },
    ],
  },
  {
    id: 'daiwa',
    manufacturer: '大和生物研究所',
    manufacturerReading: 'だいわせいぶつけんきゅうじょ',
    manufacturerUrl: 'https://daiwaseibutsu.co.jp/',
    products: [
      {
        id: 'sasahealth',
        name: 'クマザサ抽出液ササヘルス',
        reading: 'くまざさちゅうしゅつえきささへるす',
        detailUrl: 'https://daiwaseibutsu.co.jp/lp/sasahealth_lp/refresh.php',
				image: 'https://daiwaseibutsu.co.jp/lp/sasahealth_lp/assets/img/set_img_02.jpg',
      },
    ],
  },
  {
    id: 'nissei-marine',
    manufacturer: '日誠マリン工業株式会社',
    manufacturerReading: 'にっせいまりんこうぎょう',
    manufacturerUrl: 'https://nissei-marine.co.jp/',
    products: [
      {
        id: 'samemiron',
        name: 'サメミロン',
        reading: 'さめみろん',
        detailUrl: 'https://nissei-marine.co.jp/product/item01',
				image: 'https://nissei-marine.co.jp/sites/default/files/2021-02/same300P.jpg',
      },
      {
        id: 'samemiron-ace',
        name: 'サメミロンエース',
        reading: 'さめみろんえーす',
        detailUrl: 'https://nissei-marine.co.jp/product/item03',
				image: 'https://nissei-marine.co.jp/sites/default/files/2021-02/ace.jpg',
      },
    ],
  },
  {
    id: 'japan-clinic',
    manufacturer: '日本クリニック株式会社',
    manufacturerReading: 'にほんくりにっく',
    manufacturerUrl: 'https://www.japanclinic.co.jp/',
    products: [
      {
        id: 'balanstar',
        previousId: 'balanstar-z',
        name: '牡蠣肉エキス粒バランスター',
        reading: 'ばらんすたー',
        note: '当店は、JCOE研究会専売品を販売しています',
        detailUrl: 'https://www.japanclinic.co.jp/product/detail.php?id=15',
        image: 'https://www.japanclinic.co.jp/cms/img/splat/1484036595_0.jpg',
      },
    ],
  },
  {
    id: 'asahi-group-foods',
    previousId: 'japan-flavonoids-association',
    manufacturer: 'アサヒグループ食品株式会社',
    manufacturerReading: 'あさひぐるーぷしょくひん',
    manufacturerUrl: 'https://www.asahi-gf.co.jp/',
    products: [
      {
        id: 'gbe-24',
        name: 'イチョウ葉エキスGBE-24',
        reading: 'ジィビィイー24',
        detailUrl: 'https://japan-flavonoids-association.org/product/gbe_24/',
        image: 'https://japan-flavonoids-association.org/assets/img/product/gbe_24/02/img-gbe24-grain-high-dose.jpg',
      },
    ],
  },
  {
    id: 'honomi',
    manufacturer: 'ホノミ漢方 剤盛堂薬品株式会社',
    manufacturerReading: 'ほのみかんぽう ざいせいどうやくひん',
    manufacturerUrl: 'https://www.zaiseido.co.jp/',
    searchTopics: ['kampo'],
    products: [
      {
        id: 'roilluck',
        name: 'ロイルック錠',
        reading: 'ろいるっくじょう',
        detailUrl: 'https://www.zaiseido.co.jp/product/search.cgi?action=view_id&p_page_id=2&s_id=28',
				image: 'https://www.zaiseido.co.jp/product/data_image/28-01.png',
      },
    ],
  },
  {
    id: 'kracie',
    manufacturer: 'クラシエ薬品株式会社（漢方療法推進会）',
    manufacturerReading: 'くらしえやくひん',
    manufacturerUrl: 'https://www.kracie.co.jp/company/',
    searchTopics: ['kampo'],
    products: [
      {
        id: 'kakkonto',
        name: '葛根湯エキス顆粒Aクラシエ',
        reading: 'かっこんとう',
        detailUrl: 'https://www.kracie.co.jp/ph/k-suisinkai/product/packages/4987045070563/',
				image: 'https://www.kracie.co.jp/ph/k-suisinkai/product/packages/4987045070563/img/product-img.webp',
      },
      {
        id: 'ryokeijutsukanto',
        name: '漢方苓桂朮甘湯エキス顆粒S',
        reading: 'りょうけいじゅつかんとう',
        detailUrl: 'https://www.kracie.co.jp/ph/k-suisinkai/product/packages/4987045081019/',
				image: 'https://www.kracie.co.jp/ph/k-suisinkai/product/packages/4987045081019/img/product-img.webp',
      },
      {
        id: 'hangebyakujutsutemmato',
        name: '半夏白朮天麻湯エキス顆粒',
        reading: 'はんげびゃくじゅつてんまとう',
        detailUrl: 'https://www.kracie.co.jp/ph/k-suisinkai/product/packages/4987045180842/',
				image: 'https://www.kracie.co.jp/ph/k-suisinkai/product/packages/4987045180842/img/product-img.webp',
      },
    ],
  },
];

const catalogByManufacturer = [...catalogData].sort((a, b) =>
  a.manufacturerReading.localeCompare(b.manufacturerReading, 'ja'),
);

const searchCatalog = createCatalogSearch(
  catalogData.flatMap<CatalogSearchItem>((category) => [
    {
      type: 'manufacturer',
      id: category.id,
      label: category.manufacturer,
      reading: category.manufacturerReading,
      manufacturer: category.manufacturer,
      topicTerms: category.searchTopics?.flatMap((topic) => manufacturerTopics[topic]),
    },
    ...category.products.map<CatalogSearchItem>((product) => ({
      type: 'product',
      id: product.id,
      label: product.name,
      reading: product.reading ?? '',
      manufacturer: category.manufacturer,
    })),
  ]),
);

function CatalogAnchorAlias({ id, previousId }: CatalogAnchor) {
  if (!previousId) return null;
  return <span id={previousId} className="catalog__anchor-alias" data-catalog-anchor={id} aria-hidden="true" />;
}

export default function Catalog() {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const blurTimeoutRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = () => {
    if (blurTimeoutRef.current !== null) {
      window.clearTimeout(blurTimeoutRef.current);
      blurTimeoutRef.current = null;
    }
    setIsFocused(true);
  };

  const handleBlur = () => {
    blurTimeoutRef.current = window.setTimeout(() => {
      setIsFocused(false);
      blurTimeoutRef.current = null;
    }, 150);
  };

  const syncQueryFromInput = () => {
    if (inputRef.current) {
      setQuery(inputRef.current.value);
      setActiveIndex(0);
    }
  };

  const matches = useMemo(() => searchCatalog(query), [query]);

  useEffect(() => {
    const updateLegacyAnchor = () => {
      const previousId = window.location.hash.slice(1);
      const id = document.getElementById(previousId)?.dataset.catalogAnchor;
      if (!id) return;

      window.history.replaceState(window.history.state, '', `#${id}`);
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    };

    updateLegacyAnchor();
    window.addEventListener('hashchange', updateLegacyAnchor);
    if (new URLSearchParams(window.location.search).get('search') === '1') {
      inputRef.current?.focus({ preventScroll: Boolean(window.location.hash) });
    }
    return () => window.removeEventListener('hashchange', updateLegacyAnchor);
  }, []);

  const handleSelect = (id: string) => {
    setQuery('');
    if (inputRef.current) inputRef.current.value = '';
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (matches.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % matches.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + matches.length) % matches.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleSelect(matches[activeIndex].id);
    } else if (e.key === 'Escape') {
      setQuery('');
      if (inputRef.current) inputRef.current.value = '';
      setIsFocused(false);
    }
  };

  return (
    <div className="catalog-page">
      <section className="catalog section">
        <div className="container">
          <h1 className="catalog__title">取扱商品リスト</h1>
          <p className="catalog__subtitle">漢方薬・健康食品・化粧品など</p>

          <div className="catalog__search">
            <input
              ref={inputRef}
              type="search"
              className="catalog__search-input"
              placeholder="商品名・メーカー名で検索（漢字・カタカナ・ひらがな）"
              defaultValue=""
              onInput={syncQueryFromInput}
              onCompositionEnd={syncQueryFromInput}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              aria-label="商品検索"
              aria-autocomplete="list"
              aria-activedescendant={
                matches.length > 0 ? `catalog-search-option-${activeIndex}` : undefined
              }
            />
            {isFocused && query.trim() && (
              <ul className="catalog__search-results" role="listbox">
                {matches.length === 0 ? (
                  <li className="catalog__search-empty">該当なし</li>
                ) : (
                  matches.map((item, idx) => (
                    <li key={`${item.type}-${item.id}`}>
                      <button
                        type="button"
                        id={`catalog-search-option-${idx}`}
                        role="option"
                        aria-selected={idx === activeIndex}
                        className={`catalog__search-result ${idx === activeIndex ? 'catalog__search-result--active' : ''}`}
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => handleSelect(item.id)}
                      >
                        <span className={`catalog__search-tag catalog__search-tag--${item.type}`}>
                          {item.type === 'product' ? '商品' : 'メーカー'}
                        </span>
                        <span className="catalog__search-label">{item.label}</span>
                        {item.type === 'product' && (
                          <span className="catalog__search-meta">{item.manufacturer}</span>
                        )}
                      </button>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>

          <button onClick={openContactForm} className="catalog__contact-mobile">
            お問い合わせ
          </button>

          <nav className="catalog__intro" aria-label="メーカー目次">
            <ul className="catalog__toc">
              {catalogByManufacturer.map((category) => (
                <li key={category.id}>
                  <a href={`#${category.id}`}>{category.manufacturer}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="catalog__categories">
            {catalogByManufacturer.map((category) => (
              <Fragment key={category.id}>
              <div id={category.id} className="catalog__category">
                <CatalogAnchorAlias id={category.id} previousId={category.previousId} />
                <h2 className="catalog__manufacturer">
                  {category.manufacturerUrl ? (
                    <a href={category.manufacturerUrl} target="_blank" rel="noopener noreferrer">
                      {category.manufacturer}
                    </a>
                  ) : (
                    category.manufacturer
                  )}
                </h2>
                <div className="catalog__products">
                  {category.products.map((product) => (
                    <article key={product.id} id={product.id} className="catalog__product">
                      <CatalogAnchorAlias id={product.id} previousId={product.previousId} />
                      <div className="catalog__product-header">
                        <h3 className="catalog__product-name">
                          {product.detailUrl ? (
                            <a href={product.detailUrl} target="_blank" rel="noopener noreferrer">
                              {product.name}
                            </a>
                          ) : (
                            product.name
                          )}
                        </h3>
                        {product.reading && (
                          <span className="catalog__product-reading">{product.reading}</span>
                        )}
                        {product.note && (
                          <p className="catalog__product-note">{product.note}</p>
                        )}
                      </div>
                      {product.image && (
                        <div className="catalog__product-image-wrapper">
                          <a href={product.detailUrl} target="_blank" rel="noopener noreferrer">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="catalog__product-image"
                              loading="lazy"
                            />
                          </a>
                        </div>
                      )}
                      {product.internalUrl && (
                        <a href={`${product.internalUrl}/`} className="catalog__product-internal-link">
                          詳しく見る →
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </div>
              {category.id === 'chlorella' && (
                <button onClick={openContactForm} className="catalog__contact-mobile catalog__contact-mobile--inline">
                  お問い合わせ
                </button>
              )}
              </Fragment>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
