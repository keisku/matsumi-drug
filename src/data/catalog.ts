import { sitePaths } from '../siteLinks';
import { kyushinSource, yakukenSource } from './productSources';

export interface CatalogAnchor {
  id: string;
  previousId?: string;
}

export interface Product extends CatalogAnchor {
  name: string;
  reading?: string;
  note?: string;
  detailUrl?: string;
  image?: string;
  largeImage?: boolean;
  internalUrl?: string;
}

export interface ProductCategory extends CatalogAnchor {
  manufacturer: string;
  manufacturerReading: string;
  manufacturerUrl?: string;
  searchTopics?: readonly (keyof typeof manufacturerTopics)[];
  products: Product[];
}

export const manufacturerTopics = {
  kampo: ['漢方', 'かんぽう'],
} as const;

export const catalogData: ProductCategory[] = [
  {
    id: 'kyushin',
    manufacturer: kyushinSource.manufacturer.name,
    manufacturerReading: 'きゅうしんせいやく',
    manufacturerUrl: kyushinSource.manufacturer.url,
    searchTopics: ['kampo'],
    products: [
      {
        id: 'kyushin-kannouganki',
        name: '救心感應丸氣',
        reading: 'きゅうしんかんのうがんき',
        detailUrl: kyushinSource.detailUrl,
        image: 'https://www.kyushin.co.jp/research/img/kyushin_kannogan.png',
        internalUrl: sitePaths.kyushin,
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
    manufacturer: yakukenSource.manufacturer.name,
    manufacturerReading: 'くろれらこうぎょう',
    manufacturerUrl: yakukenSource.manufacturer.url,
    products: [
      {
        id: 'yakuken-biorinck',
        name: 'ヤクケンバイオリンク',
        reading: 'やくけんばいおりんく',
        detailUrl: yakukenSource.detailUrl,
        image: 'https://www.chlorella.co.jp/chlo-wp/wp-content/themes/chlorella/images/products/img_products1_biorinck@2x.jpg',
        internalUrl: sitePaths.yakuken,
      },
      {
        id: 'yakuken-biorinck-bcex',
        name: 'ヤクケン バイオリンクBCEx',
        reading: 'やくけんばいおりんくびーしーいーえっくす',
        detailUrl: yakukenSource.detailUrl,
        image: 'https://www.chlorella.co.jp/chlo-wp/wp-content/themes/chlorella/images/products/img_products1_4_6.jpg',
        internalUrl: sitePaths.yakukenBCEx,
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
        largeImage: true,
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
