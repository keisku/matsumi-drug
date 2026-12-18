import { Fragment, useEffect } from 'react';
import { catalogData, type CatalogAnchor, type Product } from '../data/catalog';
import { CatalogSearch } from './CatalogSearch';
import { ContactButton } from './ContactButton';
import './Catalog.css';

const catalogByManufacturer = [...catalogData].sort((a, b) =>
  a.manufacturerReading.localeCompare(b.manufacturerReading, 'ja'),
);

function CatalogAnchorAlias({ id, previousId }: CatalogAnchor) {
  if (!previousId) return null;
  return <span id={previousId} className="catalog__anchor-alias" data-catalog-anchor={id} aria-hidden="true" />;
}

function CatalogProductCard({ product }: { product: Product }) {
  return (
    <article id={product.id} className={`catalog__product${product.largeImage ? ' catalog__product--large-image' : ''}`}>
      <CatalogAnchorAlias id={product.id} previousId={product.previousId} />
      <div className="catalog__product-header">
        <h3 className="catalog__product-name">
          {product.detailUrl ? (
            <a href={product.detailUrl} target="_blank" rel="noopener noreferrer">{product.name}</a>
          ) : product.name}
        </h3>
        {product.reading && <span className="catalog__product-reading">{product.reading}</span>}
        {product.note && <p className="catalog__product-note">{product.note}</p>}
      </div>
      {product.image && (
        <div className="catalog__product-image-wrapper">
          <a href={product.detailUrl} target="_blank" rel="noopener noreferrer">
            <img
              src={product.image.src}
              width={product.image.width}
              height={product.image.height}
              alt={product.name}
              className="catalog__product-image"
              loading="lazy"
            />
          </a>
        </div>
      )}
      {product.internalUrl && (
        <a href={product.internalUrl} className="catalog__product-internal-link">詳しく見る →</a>
      )}
    </article>
  );
}

export default function Catalog() {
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
    return () => window.removeEventListener('hashchange', updateLegacyAnchor);
  }, []);

  return (
    <div className="catalog-page page-offset page-min-height">
      <section className="catalog section">
        <div className="container">
          <h1 className="catalog__title">取扱商品リスト</h1>
          <p className="catalog__subtitle">漢方薬・健康食品・化粧品など</p>
          <CatalogSearch />
          <ContactButton className="catalog__contact-mobile" />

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
                    ) : category.manufacturer}
                  </h2>
                  <div className="catalog__products">
                    {category.products.map((product) => <CatalogProductCard key={product.id} product={product} />)}
                  </div>
                </div>
                {category.id === 'chlorella' && (
                  <ContactButton className="catalog__contact-mobile catalog__contact-mobile--inline" />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
