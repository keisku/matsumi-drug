import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { catalogData, manufacturerTopics } from '../data/catalog';
import { searchParameter } from '../siteLinks';
import { createCatalogSearch, type CatalogSearchItem } from '../utils/catalogSearch';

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

const resultsId = 'catalog-search-results';
const optionId = (index: number) => `catalog-search-option-${index}`;

export function CatalogSearch() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const blurTimeout = useRef<number | undefined>(undefined);
  const input = useRef<HTMLInputElement>(null);
  const matches = useMemo(() => searchCatalog(query), [query]);
  const showResults = isOpen && Boolean(query.trim());
  const showOptions = showResults && matches.length > 0;

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get(searchParameter) === '1') {
      input.current?.focus({ preventScroll: Boolean(window.location.hash) });
    }
    return () => window.clearTimeout(blurTimeout.current);
  }, []);

  const openResults = () => {
    window.clearTimeout(blurTimeout.current);
    setIsOpen(true);
  };

  const updateQuery = () => {
    setQuery(input.current?.value ?? '');
    setActiveIndex(0);
    openResults();
  };

  const clearQuery = () => {
    setQuery('');
    setIsOpen(false);
    if (input.current) input.current.value = '';
  };

  const selectResult = (id: string) => {
    clearQuery();
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing || !showResults) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      clearQuery();
      return;
    }
    if (!matches.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex((index) => (index + direction + matches.length) % matches.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      selectResult(matches[activeIndex].id);
    }
  };

  return (
    <div className="catalog__search">
      <input
        ref={input}
        type="search"
        role="combobox"
        className="catalog__search-input"
        placeholder="商品名・メーカー名で検索（漢字・カタカナ・ひらがな）"
        defaultValue=""
        onInput={updateQuery}
        onCompositionEnd={updateQuery}
        onFocus={openResults}
        onBlur={() => { blurTimeout.current = window.setTimeout(() => setIsOpen(false), 150); }}
        onKeyDown={handleKeyDown}
        aria-label="商品検索"
        aria-autocomplete="list"
        aria-expanded={showOptions}
        aria-controls={showOptions ? resultsId : undefined}
        aria-activedescendant={showOptions ? optionId(activeIndex) : undefined}
      />
      {showResults && !showOptions && (
        <div className="catalog__search-results" role="status">
          <p className="catalog__search-empty">該当なし</p>
        </div>
      )}
      {showOptions && (
        <ul id={resultsId} className="catalog__search-results" role="listbox" aria-label="検索候補">
          {matches.map((item, index) => (
            <li key={`${item.type}-${item.id}`} role="presentation">
              <button
                type="button"
                id={optionId(index)}
                role="option"
                tabIndex={-1}
                aria-selected={index === activeIndex}
                className={`catalog__search-result${index === activeIndex ? ' catalog__search-result--active' : ''}`}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => selectResult(item.id)}
              >
                <span className={`catalog__search-tag catalog__search-tag--${item.type}`}>
                  {item.type === 'product' ? '商品' : 'メーカー'}
                </span>
                <span className="catalog__search-label">{item.label}</span>
                {item.type === 'product' && <span className="catalog__search-meta">{item.manufacturer}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
