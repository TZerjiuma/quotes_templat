export const marketLanguages = ["zh_cn", "zh_tw", "en"] as const;
export type MarketLanguage = (typeof marketLanguages)[number];

export type MarketTab = {
  id: number;
  name: string;
  code: string;
  sort: number;
  is_recommend: number;
  description?: string;
  icon?: string;
};

export type MarketQuote = {
  id: number | string;
  code: string;
  type: string;
  type_name: string;
  show_name: string;
  logo?: string | null;
  Price: number | string | null;
  Diff: number | string | null;
  DiffRate: number | string | null;
  is_deal: 0 | 1;
  is_rise: 0 | 1 | 2;
};

export type MarketQuotesApiResponse = {
  code: number;
  msg: string;
  data: {
    list: MarketQuote[];
    total: number;
    page?: number;
    size?: number;
  } | null;
  ts?: number;
};

export type MarketOverviewCategory = {
  id: number | string;
  code: string;
  name: string;
  icon?: string | null;
  description?: string;
  total: number;
  list: MarketQuote[];
};

export type MarketOverviewApiResponse = {
  code: number;
  msg: string;
  data: {
    lang: MarketLanguage;
    size: number;
    total: number;
    list: MarketOverviewCategory[];
  } | null;
  ts?: number;
};

const categoryLabels: Record<string, Record<MarketLanguage, string>> = {
  metals: { zh_cn: "金属", zh_tw: "金屬", en: "Metals" },
  energy: { zh_cn: "能源", zh_tw: "能源", en: "Energy" },
  futures: { zh_cn: "期货", zh_tw: "期貨", en: "Futures" },
  forex: { zh_cn: "外汇", zh_tw: "外匯", en: "Forex" },
  crypto: { zh_cn: "加密货币", zh_tw: "加密貨幣", en: "Crypto" },
  northamerica: { zh_cn: "北美", zh_tw: "北美", en: "North America" },
  europe: { zh_cn: "欧洲", zh_tw: "歐洲", en: "Europe" },
  asia: { zh_cn: "亚洲", zh_tw: "亞洲", en: "Asia" },
  latam: { zh_cn: "拉美", zh_tw: "拉美", en: "Latin America" },
};

const categoryAliases: Record<string, string> = {
  metals: "metals",
  "金属": "metals",
  "金屬": "metals",
  energy: "energy",
  "能源": "energy",
  futures: "futures",
  "期货": "futures",
  "期貨": "futures",
  forex: "forex",
  "外汇": "forex",
  "外匯": "forex",
  crypto: "crypto",
  "加密货币": "crypto",
  "加密貨幣": "crypto",
  northamerica: "northamerica",
  "north america": "northamerica",
  "北美": "northamerica",
  europe: "europe",
  "欧洲": "europe",
  "歐洲": "europe",
  asia: "asia",
  "亚洲": "asia",
  "亞洲": "asia",
  latam: "latam",
  "latin america": "latam",
  "拉美": "latam",
};

export function localizeMarketCategory(name: string, lang: MarketLanguage): string {
  const alias = categoryAliases[name.trim().toLowerCase()];
  return alias ? categoryLabels[alias][lang] : name;
}

export type MarketTabsApiResponse = {
  code: number;
  msg: string;
  data: {
    lang: MarketLanguage;
    list: MarketTab[];
    total: number;
  } | null;
  ts: number;
};

export type MarketCardCopy = {
  title: string;
  subtitle: string;
  detail: string;
};
type MarketCopy = {
  pageTitle: string;
  pageDescription: string;
  tabsTitle: string;
  loading: string;
  total: (count: number) => string;
  empty: string;
  requestError: string;
  quotesLoading: string;
  quotesError: string;
  noQuotes: string;
  marketClosed: string;
  marketFalling: string;
  marketRising: string;
  languageNames: Record<MarketLanguage, string>;
  cards: MarketCardCopy[];
};

export const marketDictionary: Record<MarketLanguage, MarketCopy> = {
  zh_cn: {
    pageTitle: "全球市场",
    pageDescription: "全球市场动态与实时波动。",
    tabsTitle: "市场分类",
    loading: "读取中…",
    total: (count) => `共 ${count} 项`,
    empty: "暂无市场分类",
    requestError: "加载失败，请重试。",
    quotesLoading: "读取行情…",
    quotesError: "加载失败，请重试。",
    noQuotes: "暂无行情。",
    marketClosed: "休市",
    marketFalling: "下跌",
    marketRising: "上涨",
    languageNames: { zh_cn: "简体", zh_tw: "繁體", en: "ENG" },
    cards: [
      { title: "外汇", subtitle: "USD / EUR · 1.0842", detail: "今日 +0.32%" },
      { title: "加密资产", subtitle: "BTC / USD · 67,482.10", detail: "今日 +2.18%" },
      { title: "美股", subtitle: "NASDAQ 100 · 18,214.60", detail: "今日 +0.74%" },
      { title: "大宗商品", subtitle: "GOLD / USD · 2,341.80", detail: "今日 −0.16%" },
    ],
  },
  zh_tw: {
    pageTitle: "全球市場",
    pageDescription: "全球市場動態與即時波動。",
    tabsTitle: "市場分類",
    loading: "讀取中…",
    total: (count) => `共 ${count} 項`,
    empty: "暫無市場分類",
    requestError: "載入失敗，請重試。",
    quotesLoading: "讀取行情…",
    quotesError: "載入失敗，請重試。",
    noQuotes: "暫無行情。",
    marketClosed: "休市",
    marketFalling: "下跌",
    marketRising: "上漲",
    languageNames: { zh_cn: "简体", zh_tw: "繁體", en: "ENG" },
    cards: [
      { title: "外匯", subtitle: "USD / EUR · 1.0842", detail: "今日 +0.32%" },
      { title: "加密資產", subtitle: "BTC / USD · 67,482.10", detail: "今日 +2.18%" },
      { title: "美股", subtitle: "NASDAQ 100 · 18,214.60", detail: "今日 +0.74%" },
      { title: "大宗商品", subtitle: "GOLD / USD · 2,341.80", detail: "今日 −0.16%" },
    ],
  },
  en: {
    pageTitle: "Global Markets",
    pageDescription: "Global markets and live moves.",
    tabsTitle: "Market categories",
    loading: "Loading…",
    total: (count) => `${count} items`,
    empty: "No market categories yet",
    requestError: "Failed to load. Try again.",
    quotesLoading: "Loading quotes…",
    quotesError: "Failed to load. Try again.",
    noQuotes: "No quotes.",
    marketClosed: "Closed",
    marketFalling: "Down",
    marketRising: "Up",
    languageNames: { zh_cn: "简体", zh_tw: "繁體", en: "ENG" },
    cards: [
      { title: "Forex", subtitle: "USD / EUR · 1.0842", detail: "Today +0.32%" },
      { title: "Crypto", subtitle: "BTC / USD · 67,482.10", detail: "Today +2.18%" },
      { title: "US equities", subtitle: "NASDAQ 100 · 18,214.60", detail: "Today +0.74%" },
      { title: "Commodities", subtitle: "GOLD / USD · 2,341.80", detail: "Today −0.16%" },
    ],
  },
};

export function isMarketLanguage(value: string): value is MarketLanguage {
  return marketLanguages.some((language) => language === value);
}
