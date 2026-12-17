export interface CatalogSearchItem {
  type: 'product' | 'manufacturer';
  id: string;
  label: string;
  reading: string;
  manufacturer: string;
  topicTerms?: readonly string[];
}

interface IndexedItem {
  item: CatalogSearchItem;
  label: string;
  reading: string;
}

const RESULT_LIMIT = 8;

function normalize(text: string) {
  return text.trim().toLowerCase();
}

function textKeys(text: string, size: number) {
  const keys = new Set<string>();
  for (let i = 0; i <= text.length - size; i++) {
    keys.add(text.slice(i, i + size));
  }
  return keys;
}

function addToIndex<T>(index: Map<string, T[]>, key: string, item: T) {
  const entries = index.get(key);
  if (entries) {
    entries.push(item);
  } else {
    index.set(key, [item]);
  }
}

export function createCatalogSearch(items: CatalogSearchItem[]) {
  const nameIndex = new Map<string, IndexedItem[]>();
  const topicIndex = new Map<string, CatalogSearchItem[]>();

  for (const item of items) {
    const label = normalize(item.label);
    const reading = normalize(item.reading);
    const entry = { item, label, reading };

    for (const size of [1, 2]) {
      const keys = new Set([...textKeys(label, size), ...textKeys(reading, size)]);
      for (const key of keys) addToIndex(nameIndex, key, entry);
    }

    for (const term of item.topicTerms ?? []) {
      addToIndex(topicIndex, normalize(term), item);
    }
  }

  return (query: string): CatalogSearchItem[] => {
    const term = normalize(query);
    if (!term) return [];

    const matches = new Set(topicIndex.get(term));
    if (matches.size >= RESULT_LIMIT) return [...matches].slice(0, RESULT_LIMIT);

    // A literal match must contain every query key. Check the shortest candidate list first.
    let candidates: IndexedItem[] | undefined;
    for (const key of textKeys(term, Math.min(term.length, 2))) {
      const entries = nameIndex.get(key);
      if (!entries) return [...matches];
      if (!candidates || entries.length < candidates.length) candidates = entries;
    }

    for (const { item, label, reading } of candidates ?? []) {
      if (label.includes(term) || reading.includes(term)) matches.add(item);
      if (matches.size === RESULT_LIMIT) break;
    }
    return [...matches];
  };
}
