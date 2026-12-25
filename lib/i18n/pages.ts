import type { MarketLanguage } from "./market";

export type LeaderQuoteCopy = {
  quote: string;
  name: string;
  role: string;
  english: string;
};

export type ThanksItemCopy = {
  name: string;
  logo: string;
};

const thanksLogoBase = "https://dns.oneboat.io/uploads/icon/images";

export type PageNavCopy = {
  home: string;
  markets: string;
  quotes: string;
  strategies: string;
  insights: string;
  ecosystem: string;
  careers: string;
  mainLabel: string;
  openMenu: string;
  closeMenu: string;
  homeLabel: string;
  currentLanguage: (label: string) => string;
};

export type PageFooterCopy = {
  contact: string;
  disclaimer: string;
  source: string;
};

export type PagePromptCardsCopy = {
  askLabel: string;
  questions: string[];
};

export type PageSupportChatCopy = {
  open: string;
  title: string;
  greeting: string;
  placeholder: string;
  send: string;
  waiting: string;
  failed: string;
  limit: string;
  qualification: string;
  qrLoading: string;
  qrUnavailable: string;
  openLogin: string;
  close: string;
};

export type PageCareersCopy = {
  eyebrow: string;
  title: string;
  description: string;
  heroAlt: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  communityLabel: string;
  communityDescription: string;
  communityAction: string;
  communitySubject: string;
  developerLabel: string;
  developerDescription: string;
  developerAction: string;
  developerSubject: string;
  downloadTitle: string;
  downloadDescription: string;
  downloadLabel: string;
  contactDownload: string;
  downloadSubject: string;
  help: string;
};

export type PageDictionary = {
  nav: PageNavCopy;
  footer: PageFooterCopy;
  promptCards: PagePromptCardsCopy;
  home: {
    heroTitle: string;
    heroDescription: string;
    learnMore: string;
    aiTitle: string;
    aiBody: string;
    aiImageAlt: string;
    thanksTitle: string;
    thanksItems: ThanksItemCopy[];
    leaderQuotes: LeaderQuoteCopy[];
  };
  ecosystem: {
    eyebrow: string;
    title: string;
    description: string;
  };
  quotes: {
    eyebrow: string;
    title: string;
    description: string;
    recommended: string;
    table: {
      instrument: string;
      price: string;
      change: string;
      rate: string;
      status: string;
      more: string;
      collapse: string;
    };
  };
  quoteDetail: {
    eyebrow: string;
    description: (name: string) => string;
    fields: {
      change: string;
      rate: string;
      status: string;
    };
    ask: {
      title: string;
      askLabel: string;
      prompts: (name: string, code: string) => string[];
    };
    kline: {
      intervals: Record<"1" | "5" | "15" | "30" | "60" | "d", string>;
      back: string;
      connected: string;
      connecting: string;
      loading: string;
      empty: string;
      ariaLabel: (code: string) => string;
      streamError: string;
    };
  };
  strategies: {
    eyebrow: string;
    title: string;
    description: string;
    list: {
      loading: string;
      failed: string;
      empty: string;
    };
    detail: {
      eyebrow: string;
      fallbackTitle: string;
      loading: string;
      failed: string;
      back: string;
      params: string;
    };
  };
  insights: {
    eyebrow: string;
    title: string;
    description: string;
    list: {
      loading: string;
      failed: string;
      empty: string;
      more: string;
    };
  };
  careers: PageCareersCopy;
  supportChat: PageSupportChatCopy;
};

export const pageDictionary: Record<MarketLanguage, PageDictionary> = {
  zh_cn: {
    nav: {
      home: "首页",
      markets: "市场",
      quotes: "行情",
      strategies: "学习",
      insights: "资讯",
      ecosystem: "未来",
      careers: "交流",
      mainLabel: "主导航",
      openMenu: "打开导航菜单",
      closeMenu: "关闭导航菜单",
      homeLabel: "Tickforge X 首页",
      currentLanguage: (label) => `当前语言：${label}`,
    },
    footer: {
      contact: "站点联系",
      disclaimer: "本站市场信息仅供参考，不构成投资建议。",
      source: "数据与素材来源：",
    },
    promptCards: {
      askLabel: "发给助手",
      questions: [
        "COMEX 黄金（XAU/USD）未来 1 个月：现在适合追多还是等回调？请给出关键支撑位、阻力位与理由。",
        "BTC/USDT 当前日线和 4 小时级别的关键支撑位、阻力位分别在哪？破位后怎么应对？",
        "今天有哪些美国重要财经数据（CPI、非农、FOMC 等）会明显影响 EUR/USD 与美元指数？各自怎么传导？",
        "日线 MA20 上穿 MA60（金叉）时，如何判断是有效突破还是假突破？请给出 3 个可验证的确认条件。",
        "英伟达（NVDA）近 1 个月走势偏强还是偏弱？关键价位和主要驱动因素是什么？",
        "短线交易 WTI 原油（1 小时级别），止损一般设多少（按 ATR 或百分比）比较合理？",
        "欧元/美元（EUR/USD）未来 2 周更偏向区间震荡还是单边趋势？给出关键点位、情景概率与失效条件。",
        "帮我总结今天加密市场（BTC/ETH）最核心的利好消息与利空因素，并说明各自对价格的传导逻辑。",
        "趋势跟踪策略在震荡行情里怎么减少回撤？请给出 3 条可执行规则（信号过滤、仓位、止损）。",
        "做高波动品种（如加密货币、原油）时，单笔仓位控制在账户多少比例比较稳妥？请按 1%~2% 单笔风险法则说明。",
      ],
    },
    home: {
      heroTitle: "快速掌握全球行情",
      heroDescription:
        "整合全球 9 大金融市场实时报价，24 小时 AI 策略学习，自动追踪行情变化并输出可执行交易洞察",
      learnMore: "了解更多",
      aiTitle: "AI 量化交易，以多因子模型驱动每一次机构级决策。",
      aiBody:
        "系统融合深度学习与时序预测算法，7×24 小时实时追踪全球多资产盘口微结构与量价因子，精准捕捉动量突破、均值回归及波动率异动，即时生成高置信度 Alpha 交易信号。从因子挖掘、样本外回测到低延迟自动化执行，全链路嵌入动态仓位管理与最大回撤风控机制，剥离主观情绪干扰，持续优化风险调整后收益与策略稳定性。",
      aiImageAlt: "AI 量化交易",
      thanksTitle: "特别鸣谢",
      thanksItems: [
        { name: "TradingView", logo: `${thanksLogoBase}/tradingview.png` },
        { name: "Claude", logo: `${thanksLogoBase}/claude.png` },
        { name: "OpenAI", logo: `${thanksLogoBase}/openai.png` },
        { name: "Grok", logo: `${thanksLogoBase}/grok.png` },
        { name: "英伟达", logo: `${thanksLogoBase}/nvidia.png` },
        { name: "Google", logo: `${thanksLogoBase}/google.png` },
      ],
      leaderQuotes: [
        {
          quote:
            "信息的民主化让传统主动投资变得难得多。我们必须改变整个生态——这意味着无论是在量化策略还是传统投资策略中，都要更多地依托大数据、人工智能、因子与模型。",
          name: "拉里·芬克",
          role: "贝莱德董事长兼 CEO",
          english: "Larry Fink — Chairman and CEO, BlackRock",
        },
        {
          quote:
            "人工智能以及滋养它的数据，将对未来成功至关重要，落地新技术的意义怎么强调都不为过。AI 已帮助我们显著降低风险，并通过最优执行策略与自动化预测分析，大幅提升交易优化与组合构建能力。",
          name: "杰米·戴蒙",
          role: "摩根大通董事长兼 CEO",
          english: "Jamie Dimon — Chairman and CEO, JPMorgan Chase",
        },
        {
          quote:
            "机器学习模型在短线交易中表现非常出色——我说的短线是指未来几分钟的行情；但放到未来一两年的长周期预测，就会开始失效。",
          name: "肯·格里芬",
          role: "城堡投资创始人兼 CEO",
          english: "Ken Griffin — Founder and CEO, Citadel",
        },
      ],
    },
    ecosystem: {
      eyebrow: "THE ECOSYSTEM",
      title: "未来生态",
      description: "从日常问题开始，逐步打造懂你的 AI 投资助手。",
    },
    quotes: {
      eyebrow: "LIVE QUOTES",
      title: "行情列表",
      description: "汇集全球市场实时价格与涨跌变化，帮助你快速掌握行情动态。",
      recommended: "推荐",
      table: {
        instrument: "品种",
        price: "价格",
        change: "涨跌",
        rate: "涨跌幅",
        status: "状态",
        more: "更多",
        collapse: "收起",
      },
    },
    quoteDetail: {
      eyebrow: "LIVE K-LINE",
      description: (name) => `查看 ${name} 的历史 K 线与实时行情变化。`,
      fields: {
        change: "涨跌",
        rate: "涨跌幅",
        status: "状态",
      },
      ask: {
        title: "问问助手",
        askLabel: "预测短期走势",
        prompts: (name, code) => [
          `预测 ${name}（${code}）未来短期走势`,
        ],
      },
      kline: {
        intervals: {
          "1": "1分",
          "5": "5分",
          "15": "15分",
          "30": "30分",
          "60": "1小时",
          d: "日线",
        },
        back: "返回",
        connected: "实时推送已连接",
        connecting: "正在连接实时行情",
        loading: "正在加载 K 线…",
        empty: "暂时没有 K 线数据",
        ariaLabel: (code) => `${code} K 线图`,
        streamError: "实时数据连接中断或部分数据不可用，图表会尝试继续更新。",
      },
    },
    strategies: {
      eyebrow: "AI STRATEGIES",
      title: "策略学习",
      description:
        "AI 持续梳理市场信号与风险因子，帮助你理解变化背后的驱动，而不是追逐噪声。",
      list: {
        loading: "正在加载策略…",
        failed: "策略暂时无法加载，请稍后重试。",
        empty: "暂无策略内容。",
      },
      detail: {
        eyebrow: "STRATEGY LEARNING",
        fallbackTitle: "策略详情",
        loading: "正在加载策略…",
        failed: "策略详情暂时无法加载，请稍后重试。",
        back: "返回",
        params: "策略参数",
      },
    },
    insights: {
      eyebrow: "PEOPLE & INSIGHTS",
      title: "前沿资讯",
      description: "关注市场动态与行业资讯，及时掌握重要变化。",
      list: {
        loading: "正在加载资讯…",
        failed: "资讯暂时无法加载，请稍后重试。",
        empty: "暂无资讯。",
        more: "加载更多",
      },
    },
    careers: {
      eyebrow: "JOIN TICKFORGE X",
      title: "把全球市场装进口袋",
      description: "加入 Tickforge X，随时掌握市场动态、行情变化与 AI 洞察，和其他交易者交流，也能直接和开发者沟通。",
      heroAlt: "Tickforge X 应用",
      heroEyebrow: "TICKFORGE X MOBILE",
      heroTitle: "市场变化，随时在手",
      heroDescription: "一个应用，连接全球行情、市场资讯与智能分析。",
      communityLabel: "加入社区",
      communityDescription: "与其他交易者交流行情观点、策略思路和使用技巧，第一时间获取产品进展。",
      communityAction: "加入社区",
      communitySubject: "加入社区",
      developerLabel: "联系开发者",
      developerDescription: "有功能建议、问题反馈或合作需求？直接联系开发者团队。",
      developerAction: "联系开发者",
      developerSubject: "联系开发者",
      downloadTitle: "下载应用",
      downloadDescription: "安卓与苹果通用一个版本，马上开始掌握全球行情与 AI 洞察。",
      downloadLabel: "下载",
      contactDownload: "联系我们获取下载方式",
      downloadSubject: "应用下载",
      help: "下载或安装遇到问题？联系",
    },
    supportChat: {
      open: "打开 X 助手",
      title: "X 助手",
      greeting: "你好，有什么可以帮你？",
      placeholder: "输入你的问题…",
      send: "发送",
      waiting: "正在回复…",
      failed: "暂时无法连接客服，请稍后再试。",
      limit: "今日次数已用尽",
      qualification: "申请完整资格",
      qrLoading: "正在获取申请入口…",
      qrUnavailable: "暂时无法获取申请入口，请稍后再试。",
      openLogin: "打开申请入口",
      close: "关闭",
    },
  },
  zh_tw: {
    nav: {
      home: "首頁",
      markets: "市場",
      quotes: "行情",
      strategies: "學習",
      insights: "資訊",
      ecosystem: "未來",
      careers: "交流",
      mainLabel: "主導覽",
      openMenu: "開啟導覽選單",
      closeMenu: "關閉導覽選單",
      homeLabel: "Tickforge X 首頁",
      currentLanguage: (label) => `當前語言：${label}`,
    },
    footer: {
      contact: "站點聯絡",
      disclaimer: "本站市場資訊僅供參考，不構成投資建議。",
      source: "資料與素材來源：",
    },
    promptCards: {
      askLabel: "發給助手",
      questions: [
        "COMEX 黃金（XAU/USD）未來 1 個月：現在適合追多還是等回檔？請給出關鍵支撐位、阻力位與理由。",
        "BTC/USDT 目前日線和 4 小時級別的關鍵支撐位、阻力位分別在哪？破位後怎麼應對？",
        "今天有哪些美國重要財經數據（CPI、非農、FOMC 等）會明顯影響 EUR/USD 與美元指數？各自怎麼傳導？",
        "日線 MA20 上穿 MA60（金叉）時，如何判斷是有效突破還是假突破？請給出 3 個可驗證的確認條件。",
        "輝達（NVDA）近 1 個月走勢偏強還是偏弱？關鍵價位和主要驅動因素是什麼？",
        "短線交易 WTI 原油（1 小時級別），停損一般設多少（按 ATR 或百分比）比較合理？",
        "歐元/美元（EUR/USD）未來 2 週更偏向區間震盪還是單邊趨勢？給出關鍵點位、情景機率與失效條件。",
        "幫我總結今天加密市場（BTC/ETH）最核心的利多與利空因素，並說明各自對價格的傳導邏輯。",
        "趨勢跟隨策略在震盪行情裡怎麼減少回撤？請給出 3 條可執行規則（訊號過濾、倉位、停損）。",
        "做高波動品種（如加密貨幣、原油）時，單筆倉位控制在帳戶多少比例比較穩妥？請按 1%~2% 單筆風險法則說明。",
      ],
    },
    home: {
      heroTitle: "快速掌握全球行情",
      heroDescription:
        "整合全球 9 大金融市場即時報價，24 小時 AI 策略學習，自動追蹤行情變化並輸出可執行交易洞察",
      learnMore: "瞭解更多",
      aiTitle: "AI 量化交易，以多因子模型驅動每一次機構級決策。",
      aiBody:
        "系統融合深度學習與時序預測演算法，7×24 小時即時追蹤全球多資產盤口微結構與量價因子，精準捕捉動能突破、均值回歸及波動率異動，即時生成高置信度 Alpha 交易訊號。從因子挖掘、樣本外回測到低延遲自動化執行，全鏈路嵌入動態倉位管理與最大回撤風控機制，剝離主觀情緒干擾，持續優化風險調整後收益與策略穩定性。",
      aiImageAlt: "AI 量化交易",
      thanksTitle: "特別鳴謝",
      thanksItems: [
        { name: "TradingView", logo: `${thanksLogoBase}/tradingview.png` },
        { name: "Claude", logo: `${thanksLogoBase}/claude.png` },
        { name: "OpenAI", logo: `${thanksLogoBase}/openai.png` },
        { name: "Grok", logo: `${thanksLogoBase}/grok.png` },
        { name: "輝達", logo: `${thanksLogoBase}/nvidia.png` },
        { name: "Google", logo: `${thanksLogoBase}/google.png` },
      ],
      leaderQuotes: [
        {
          quote:
            "資訊的民主化讓傳統主動投資變得難得多。我們必須改變整個生態——這意味著無論是在量化策略還是傳統投資策略中，都要更多地依託大數據、人工智慧、因子與模型。",
          name: "賴瑞·芬克",
          role: "貝萊德董事長兼 CEO",
          english: "Larry Fink — Chairman and CEO, BlackRock",
        },
        {
          quote:
            "人工智慧以及滋養它的資料，將對未來成功至關重要，落地新技術的意義怎麼強調都不為過。AI 已幫助我們顯著降低風險，並透過最優執行策略與自動化預測分析，大幅提升交易優化與組合建構能力。",
          name: "傑米·戴蒙",
          role: "摩根大通董事長兼 CEO",
          english: "Jamie Dimon — Chairman and CEO, JPMorgan Chase",
        },
        {
          quote:
            "機器學習模型在短線交易中表現非常出色——我說的短線是指未來幾分鐘的行情；但放到未來一兩年的長週期預測，就會開始失效。",
          name: "肯·葛瑞芬",
          role: "城堡投資創辦人兼 CEO",
          english: "Ken Griffin — Founder and CEO, Citadel",
        },
      ],
    },
    ecosystem: {
      eyebrow: "THE ECOSYSTEM",
      title: "未來生態",
      description: "從日常問題開始，逐步打造懂你的 AI 投資助手。",
    },
    quotes: {
      eyebrow: "LIVE QUOTES",
      title: "行情列表",
      description: "匯集全球市場即時價格與漲跌變化，幫助你快速掌握行情動態。",
      recommended: "推薦",
      table: {
        instrument: "品種",
        price: "價格",
        change: "漲跌",
        rate: "漲跌幅",
        status: "狀態",
        more: "更多",
        collapse: "收起",
      },
    },
    quoteDetail: {
      eyebrow: "LIVE K-LINE",
      description: (name) => `查看 ${name} 的歷史 K 線與即時行情變化。`,
      fields: {
        change: "漲跌",
        rate: "漲跌幅",
        status: "狀態",
      },
      ask: {
        title: "問問助手",
        askLabel: "預測短期走勢",
        prompts: (name, code) => [
          `預測 ${name}（${code}）未來短期走勢`,
        ],
      },
      kline: {
        intervals: {
          "1": "1分",
          "5": "5分",
          "15": "15分",
          "30": "30分",
          "60": "1小時",
          d: "日線",
        },
        back: "返回",
        connected: "即時推送已連線",
        connecting: "正在連接即時行情",
        loading: "正在載入 K 線…",
        empty: "暫時沒有 K 線資料",
        ariaLabel: (code) => `${code} K 線圖`,
        streamError: "即時資料連線中斷或部分資料不可用，圖表會嘗試繼續更新。",
      },
    },
    strategies: {
      eyebrow: "AI STRATEGIES",
      title: "策略學習",
      description:
        "AI 持續梳理市場訊號與風險因子，幫助你理解變化背後的驅動，而不是追逐雜訊。",
      list: {
        loading: "正在載入策略…",
        failed: "策略暫時無法載入，請稍後重試。",
        empty: "暫無策略內容。",
      },
      detail: {
        eyebrow: "STRATEGY LEARNING",
        fallbackTitle: "策略詳情",
        loading: "正在載入策略…",
        failed: "策略詳情暫時無法載入，請稍後重試。",
        back: "返回",
        params: "策略參數",
      },
    },
    insights: {
      eyebrow: "PEOPLE & INSIGHTS",
      title: "前沿資訊",
      description: "關注市場動態與行業資訊，及時掌握重要變化。",
      list: {
        loading: "正在載入資訊…",
        failed: "資訊暫時無法載入，請稍後重試。",
        empty: "暫無資訊。",
        more: "載入更多",
      },
    },
    careers: {
      eyebrow: "JOIN TICKFORGE X",
      title: "把全球市場裝進口袋",
      description: "加入 Tickforge X，隨時掌握市場動態、行情變化與 AI 洞察，和其他交易者交流，也能直接和開發者溝通。",
      heroAlt: "Tickforge X 應用程式",
      heroEyebrow: "TICKFORGE X MOBILE",
      heroTitle: "市場變化，隨時在手",
      heroDescription: "一個應用程式，連結全球行情、市場資訊與智慧分析。",
      communityLabel: "加入社區",
      communityDescription: "與其他交易者交流行情觀點、策略思路和使用技巧，第一時間取得產品進展。",
      communityAction: "加入社區",
      communitySubject: "加入社區",
      developerLabel: "聯絡開發者",
      developerDescription: "有功能建議、問題回報或合作需求？直接聯絡開發者團隊。",
      developerAction: "聯絡開發者",
      developerSubject: "聯絡開發者",
      downloadTitle: "下載應用程式",
      downloadDescription: "Android 與 Apple 共用同一版本，馬上開始掌握全球行情與 AI 洞察。",
      downloadLabel: "下載",
      contactDownload: "聯絡我們取得下載方式",
      downloadSubject: "應用程式下載",
      help: "下載或安裝遇到問題？聯絡",
    },
    supportChat: {
      open: "開啟 X 助手",
      title: "X 助手",
      greeting: "你好，有什麼可以幫你？",
      placeholder: "輸入你的問題…",
      send: "發送",
      waiting: "正在回覆…",
      failed: "暫時無法連線客服，請稍後再試。",
      limit: "今日次數已用盡",
      qualification: "申請完整資格",
      qrLoading: "正在取得申請入口…",
      qrUnavailable: "暫時無法取得申請入口，請稍後再試。",
      openLogin: "開啟申請入口",
      close: "關閉",
    },
  },
  en: {
    nav: {
      home: "Home",
      markets: "Markets",
      quotes: "Quotes",
      strategies: "Learn",
      insights: "Insights",
      ecosystem: "Future",
      careers: "Community",
      mainLabel: "Main navigation",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      homeLabel: "Tickforge X home",
      currentLanguage: (label) => `Current language: ${label}`,
    },
    footer: {
      contact: "Contact",
      disclaimer: "Market info for reference only — not investment advice.",
      source: "Data & media source: ",
    },
    promptCards: {
      askLabel: "Ask now",
      questions: [
        "COMEX gold (XAU/USD) over the next month: buy the breakout or wait for a pullback? Give key support and resistance with reasoning.",
        "Where are the key support and resistance levels for BTC/USDT on the daily and 4-hour charts, and how should I react if they break?",
        "Which US economic releases today (CPI, NFP, FOMC, etc.) could move EUR/USD and the dollar index, and how does each transmit?",
        "When the daily MA20 crosses above MA60, how do I tell a real breakout from a fake one? Give 3 verifiable confirmation rules.",
        "Is NVIDIA (NVDA) strong or weak over the past month? What are the key levels and main drivers?",
        "For short-term WTI crude trades on the 1-hour chart, where should the stop loss sit (in ATR or percentage terms)?",
        "Will EUR/USD range or trend over the next two weeks? Give key levels, scenario probabilities and invalidation conditions.",
        "Summarize today's biggest bullish and bearish crypto news (BTC/ETH) and explain how each transmits to price.",
        "How can a trend-following strategy cut drawdowns in choppy markets? Give 3 actionable rules (signal filter, sizing, stops).",
        "For high-volatility instruments like crypto and crude, what share of the account should one position use? Explain with the 1%-2% risk rule.",
      ],
    },
    home: {
      heroTitle: "Read global markets at a glance",
      heroDescription:
        "Live quotes across nine global markets, around-the-clock AI strategy learning that tracks moves and turns them into actionable trading insight.",
      learnMore: "Learn more",
      aiTitle:
        "AI quant trading, with multi-factor models behind every institutional-grade decision.",
      aiBody:
        "The system combines deep learning with time-series forecasting to track order-book microstructure and volume-price factors across global multi-asset markets 24/7. It captures momentum breakouts, mean reversion and volatility spikes, then generates high-confidence alpha signals in real time. Factor mining, out-of-sample backtesting and low-latency automated execution are all wired to dynamic position sizing and max drawdown controls, stripping out emotional bias and steadily improving risk-adjusted return and strategy stability.",
      aiImageAlt: "AI quant trading",
      thanksTitle: "Special thanks",
      thanksItems: [
        { name: "TradingView", logo: `${thanksLogoBase}/tradingview.png` },
        { name: "Claude", logo: `${thanksLogoBase}/claude.png` },
        { name: "OpenAI", logo: `${thanksLogoBase}/openai.png` },
        { name: "Grok", logo: `${thanksLogoBase}/grok.png` },
        { name: "NVIDIA", logo: `${thanksLogoBase}/nvidia.png` },
        { name: "Google", logo: `${thanksLogoBase}/google.png` },
      ],
      leaderQuotes: [
        {
          quote:
            "The democratization of information has made traditional active investing much harder. We have to change the whole ecosystem — which means leaning more on big data, AI, factors and models, in quant and traditional strategies alike.",
          name: "Larry Fink",
          role: "Chairman and CEO, BlackRock",
          english: "Larry Fink — Chairman and CEO, BlackRock",
        },
        {
          quote:
            "AI and the data that feeds it will be critical to future success; the significance of putting new technology to work cannot be overstated. AI has already helped us cut risk materially and lifted trade optimization and portfolio construction through optimal execution and automated predictive analytics.",
          name: "Jamie Dimon",
          role: "Chairman and CEO, JPMorgan Chase",
          english: "Jamie Dimon — Chairman and CEO, JPMorgan Chase",
        },
        {
          quote:
            "Machine learning models are excellent in short-term trading — by short-term I mean the next few minutes; over a one-to-two-year horizon they start to break down.",
          name: "Ken Griffin",
          role: "Founder and CEO, Citadel",
          english: "Ken Griffin — Founder and CEO, Citadel",
        },
      ],
    },
    ecosystem: {
      eyebrow: "THE ECOSYSTEM",
      title: "The ecosystem",
      description:
        "Start from everyday problems and build an AI investing assistant that truly understands you.",
    },
    quotes: {
      eyebrow: "LIVE QUOTES",
      title: "Market quotes",
      description:
        "Real-time prices and moves from global markets, so you can follow the market at a glance.",
      recommended: "Recommended",
      table: {
        instrument: "Market",
        price: "Price",
        change: "Change",
        rate: "Change %",
        status: "Status",
        more: "More",
        collapse: "Collapse",
      },
    },
    quoteDetail: {
      eyebrow: "LIVE K-LINE",
      description: (name) => `View historical candles and live price action for ${name}.`,
      fields: {
        change: "Change",
        rate: "Change %",
        status: "Status",
      },
      ask: {
        title: "Ask the assistant",
        askLabel: "Predict short-term",
        prompts: (name, code) => [
          `Predict the short-term outlook for ${name} (${code})`,
        ],
      },
      kline: {
        intervals: {
          "1": "1m",
          "5": "5m",
          "15": "15m",
          "30": "30m",
          "60": "1h",
          d: "1D",
        },
        back: "Back",
        connected: "Live stream connected",
        connecting: "Connecting to live quotes",
        loading: "Loading candles…",
        empty: "No candle data yet",
        ariaLabel: (code) => `${code} candlestick chart`,
        streamError:
          "Live data interrupted or partially unavailable; the chart will keep trying to update.",
      },
    },
    strategies: {
      eyebrow: "AI STRATEGIES",
      title: "Strategy learning",
      description:
        "AI keeps mapping market signals and risk factors so you understand what drives change instead of chasing noise.",
      list: {
        loading: "Loading strategies…",
        failed: "Strategies are unavailable right now. Please try again.",
        empty: "No strategies available.",
      },
      detail: {
        eyebrow: "STRATEGY LEARNING",
        fallbackTitle: "Strategy details",
        loading: "Loading strategy…",
        failed: "Strategy details are unavailable right now. Please try again.",
        back: "Back",
        params: "Parameters",
      },
    },
    insights: {
      eyebrow: "PEOPLE & INSIGHTS",
      title: "Insights",
      description: "Follow market moves and industry news to stay on top of what matters.",
      list: {
        loading: "Loading news…",
        failed: "News is unavailable right now. Please try again.",
        empty: "No news available.",
        more: "Load more",
      },
    },
    careers: {
      eyebrow: "JOIN TICKFORGE X",
      title: "Global markets in your pocket",
      description: "Join Tickforge X to stay on top of market moves, global quotes, and AI insights — talk with other traders and reach the developer team directly.",
      heroAlt: "Tickforge X mobile app",
      heroEyebrow: "TICKFORGE X MOBILE",
      heroTitle: "Stay close to every market move",
      heroDescription: "Global quotes, market news, and intelligent insights in one app.",
      communityLabel: "Join the community",
      communityDescription: "Exchange market views, strategy ideas and tips with other traders, and hear about product updates first.",
      communityAction: "Join the community",
      communitySubject: "Join the community",
      developerLabel: "Contact the developer",
      developerDescription: "Feature requests, bug reports or partnership ideas? Reach the developer team directly.",
      developerAction: "Contact the developer",
      developerSubject: "Contact the developer",
      downloadTitle: "Download the app",
      downloadDescription: "One build covers both Android and Apple — start following global markets and AI insights right away.",
      downloadLabel: "Download",
      contactDownload: "Contact us for download access",
      downloadSubject: "App download",
      help: "Need help downloading or installing? Contact",
    },
    supportChat: {
      open: "Open X Assistant",
      title: "X Assistant",
      greeting: "Hi! How can I help?",
      placeholder: "Ask a question…",
      send: "Send",
      waiting: "Replying…",
      failed: "Support is unavailable right now. Please try again.",
      limit: "You've reached today's limit",
      qualification: "Apply for full access",
      qrLoading: "Loading application link…",
      qrUnavailable: "The application link is unavailable right now. Please try again later.",
      openLogin: "Open application",
      close: "Close",
    },
  },
};
