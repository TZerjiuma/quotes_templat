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

export type QuantModelCopy = {
  key: string;
  tag: string;
  title: string;
  body: string;
};

export type QuantModelsCopy = {
  title: string;
  prev: string;
  next: string;
  items: QuantModelCopy[];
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
    quant: QuantModelsCopy;
    thanksTitle: string;
    thanksItems: ThanksItemCopy[];
    leaderQuotes: LeaderQuoteCopy[];
  };
  ecosystem: {
    eyebrow: string;
    title: string;
    description: string;
    demo: {
      label: string;
      caption: string;
      download: string;
    };
    stats: {
      value: string;
      label: string;
      hint: string;
    }[];
    modules: {
      title: string;
      description: string;
      open: string;
      items: {
        key: string;
        title: string;
        body: string;
        meta: string;
        href: string;
      }[];
    };
    roadmap: {
      title: string;
      description: string;
      note: string;
      phases: {
        phase: string;
        status: string;
        tone: "done" | "now" | "next";
        title: string;
        items: string[];
      }[];
    };
    steps: {
      title: string;
      description: string;
      items: {
        step: string;
        title: string;
        body: string;
      }[];
    };
    prompts: {
      title: string;
      description: string;
      hint: string;
    };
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
      prompts: (name: string) => string[];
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
    detail: {
      fallbackTitle: string;
      back: string;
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
      askLabel: "发送预测",
      questions: [
        "预测 COMEX 黄金走势，给出支撑位、阻力位与理由。",
        "BTC/USDT 关键支撑、阻力位在哪？",
        "哪些美国数据（CPI、非农、FOMC）会影响 EUR/USD？",
        "MA20 上穿 MA60，如何确认有效突破？给出 3 个条件。",
        "英伟达走势如何？关键价位和驱动因素是什么？",
        "WTI 原油止损怎么设比较合理？",
        "EUR/USD 区间还是趋势？给出关键点位与失效条件。",
        "总结 BTC/ETH 的主要利好与利空。",
        "震荡行情里趋势策略怎么减少回撤？给出 3 条规则。",
        "高波动品种单笔仓位怎么控制？按 1%~2% 风险法则说明。",
        "黄金走势如何？给出关键点位。",
        "美股科技股偏强还是偏弱？",
        "美元指数走势预测。",
        "原油市场有哪些关键消息？",
        "比特币行情怎么走？",
      ],
    },
    home: {
      heroTitle: "快速掌握全球行情",
      heroDescription:
        "全球 9 大市场实时报价，24 小时 AI 策略学习与行情洞察。",
      learnMore: "了解更多",
      aiTitle: "AI 量化交易，多因子模型驱动。",
      aiBody:
        "深度学习与时序预测实时追踪全球量价因子，捕捉突破、均值回归与波动异动，生成交易信号，并嵌入仓位管理与回撤风控。",
      aiImageAlt: "AI 量化交易",
      quant: {
        title: "量化模型",
        prev: "上一个模型",
        next: "下一个模型",
        items: [
          { key: "perp", tag: "CRYPTO PERP", title: "加密永续套利", body: "永续资金费率年化收益，叠加基差 z-score 衡量偏离。" },
          { key: "equity", tag: "US EQUITY", title: "美股多因子", body: "12 个月动量、质量与波动率三因子标准化后合成打分。" },
          { key: "metals", tag: "GOLD / SILVER", title: "金银比均值回归", body: "金银对数比的偏离与回归速度，半衰期决定持有周期。" },
          { key: "cta", tag: "COMMODITY CTA", title: "商品期货 CTA", body: "多周期时序动量截面打分，叠加展期收益合成信号。" },
          { key: "g10fx", tag: "G10 FX", title: "G10 外汇", body: "3 个月利差套息与 12 个月汇率动量标准化合成打分。" },
        ],
      },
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
            "信息的民主化让主动投资更难，我们必须更多依托大数据、AI、因子与模型。",
          name: "拉里·芬克",
          role: "贝莱德董事长兼 CEO",
          english: "Larry Fink — Chairman and CEO, BlackRock",
        },
        {
          quote:
            "AI 及其数据对未来的成功至关重要，已帮助我们降低风险、优化执行与组合构建。",
          name: "杰米·戴蒙",
          role: "摩根大通董事长兼 CEO",
          english: "Jamie Dimon — Chairman and CEO, JPMorgan Chase",
        },
        {
          quote:
            "机器学习擅长未来几分钟的短线交易，但一到一两年周期就会失效。",
          name: "肯·格里芬",
          role: "城堡投资创始人兼 CEO",
          english: "Ken Griffin — Founder and CEO, Citadel",
        },
      ],
    },
    ecosystem: {
      eyebrow: "THE ECOSYSTEM",
      title: "未来生态",
      description: "走势、资讯与 AI 行情预测。",
      demo: {
        label: "策略手册",
        caption: "五类资产量化交易策略手册，支持在线预览与 PDF 下载。",
        download: "下载 PDF",
      },
      stats: [
        { value: "9", label: "大市场", hint: "分类覆盖" },
        { value: "2s", label: "实时推送", hint: "行情与 K 线" },
        { value: "6", label: "K 线周期", hint: "1 分钟至日线" },
        { value: "3", label: "站点语言", hint: "简中 / 繁中 / EN" },
      ],
      modules: {
        title: "生态模块",
        description: "从行情到预测，再到学习与交流，六个模块连成完整闭环。",
        open: "进入",
        items: [
          { key: "markets", title: "全球市场", body: "9 大市场分类，股票、外汇、加密与商品一屏总览。", meta: "9 MARKETS", href: "/markets" },
          { key: "quotes", title: "实时行情", body: "真实数据源 2 秒级刷新，涨跌与涨跌幅实时同步。", meta: "2S LIVE", href: "/quotes" },
          { key: "kline", title: "K 线与预测", body: "6 个周期 K 线实时推送，一键让 AI 给出关键价位。", meta: "6 TIMEFRAMES", href: "/quotes" },
          { key: "strategies", title: "策略学习", body: "AI 拆解市场信号与风险因子，看懂变化背后的驱动。", meta: "AI STRATEGIES", href: "/strategies" },
          { key: "insights", title: "前沿资讯", body: "市场动态与行业资讯，持续更新。", meta: "INSIGHTS", href: "/insights" },
          { key: "careers", title: "社区与应用", body: "加入社区交流观点，下载移动端随时看盘。", meta: "COMMUNITY", href: "/careers" },
        ],
      },
      roadmap: {
        title: "未来路线图",
        description: "从现在到下一步，Tickforge X 会往哪里走。",
        note: "路线图为当前规划方向，可能随进展调整。",
        phases: [
          { phase: "PHASE 01", status: "已上线", tone: "done", title: "实时数据底座", items: ["全球 9 大市场行情接入", "K 线 2 秒级 SSE 实时推送", "简体 / 繁體 / English 三语"] },
          { phase: "PHASE 02", status: "已上线", tone: "done", title: "AI 与内容", items: ["AI 行情预测助手", "策略学习与前沿资讯", "移动端应用与社区入口"] },
          { phase: "PHASE 03", status: "进行中", tone: "now", title: "更全的实时覆盖", items: ["更多市场品种接入秒级报价", "自选列表与价格提醒", "策略回测与信号推送"] },
          { phase: "PHASE 04", status: "规划中", tone: "next", title: "开放的策略生态", items: ["社区策略分享与订阅", "开放 API 与数据订阅", "个性化工作台"] },
        ],
      },
      steps: {
        title: "三步上手",
        description: "看完行情，顺手问一句 AI。",
        items: [
          { step: "01", title: "看行情", body: "在「行情」里选一个品种，打开 2 秒级实时 K 线。" },
          { step: "02", title: "问 AI", body: "点击提示词卡片，AI 助手会分析支撑、阻力与失效条件。" },
          { step: "03", title: "学策略", body: "在「学习」与「资讯」里复盘图形、因子与风险控制。" },
        ],
      },
      prompts: {
        title: "AI 提示词示例",
        description: "挑一条现成的提示词，看看 AI 如何给出结构化的预测。",
        hint: "点击「发送预测」，提示词会自动填入右下角的 AI 助手。",
      },
    },
    quotes: {
      eyebrow: "LIVE QUOTES",
      title: "行情列表",
      description: "全球市场实时价格与涨跌。",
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
      description: (name) => `${name} 历史 K 线与实时行情。`,
      fields: {
        change: "涨跌",
        rate: "涨跌幅",
        status: "状态",
      },
      ask: {
        title: "行情预测",
        askLabel: "预测",
        prompts: (name) => [
          `[角色] 你是一名冷静的盘面风控员，专门帮交易员在情绪上头时泼冷水。\n[输入] 标的：${name}；当前异动表现：[如 5分钟放量拉升 4%，突破前高 XX]；量能与板块情况：[如 成交量较均量放大 2 倍，同行多数横盘]。\n[任务]\n1. 列出支持“真突破”的 3 个盘面确认条件（量价配合、回踩承接、板块共振等）。\n2. 列出暗示“诱多/假突破”的 3 个危险信号（背离、长上影、孤军奋战等）。\n3. 如果我现在还没进场，给出“不追高”的 2 种右侧确认等法（如回踩不破、二次放量），并说明放弃交易的底线。`,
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
        connected: "实时已连接",
        connecting: "连接实时行情…",
        loading: "加载 K 线…",
        empty: "暂无 K 线数据",
        ariaLabel: (code) => `${code} K 线图`,
        streamError: "实时连接中断，图表会尝试继续更新。",
      },
    },
    strategies: {
      eyebrow: "AI STRATEGIES",
      title: "策略学习",
      description:
        "AI 梳理市场信号与风险因子，看懂变化背后的驱动。",
      list: {
        loading: "正在加载策略…",
        failed: "加载失败，请重试。",
        empty: "暂无策略内容。",
      },
      detail: {
        eyebrow: "STRATEGY LEARNING",
        fallbackTitle: "策略详情",
        loading: "正在加载策略…",
        failed: "加载失败，请重试。",
        back: "返回",
        params: "策略参数",
      },
    },
    insights: {
      eyebrow: "PEOPLE & INSIGHTS",
      title: "前沿资讯",
      description: "市场动态与行业资讯。",
      list: {
        loading: "正在加载资讯…",
        failed: "加载失败，请重试。",
        empty: "暂无资讯。",
        more: "加载更多",
      },
      detail: {
        fallbackTitle: "资讯详情",
        back: "返回",
      },
    },
    careers: {
      eyebrow: "JOIN TICKFORGE X",
      title: "把全球市场装进口袋",
      description: "市场动态、行情与 AI 洞察，与交易者和开发者直接交流。",
      heroAlt: "Tickforge X 应用",
      heroEyebrow: "TICKFORGE X MOBILE",
      heroTitle: "市场变化，随时在手",
      heroDescription: "一个应用，连接全球行情、市场资讯与智能分析。",
      communityLabel: "加入社区",
      communityDescription: "交流行情观点与策略，获取产品进展。",
      communityAction: "加入社区",
      communitySubject: "加入社区",
      developerLabel: "联系开发者",
      developerDescription: "功能建议、问题反馈或合作，直接联系开发者。",
      developerAction: "联系开发者",
      developerSubject: "联系开发者",
      downloadTitle: "下载应用",
      downloadDescription: "安卓与苹果通用，随时掌握行情与 AI 洞察。",
      downloadLabel: "下载",
      contactDownload: "联系我们获取下载方式",
      downloadSubject: "应用下载",
      help: "下载或安装遇到问题？联系",
    },
    supportChat: {
      open: "行情预测",
      title: "行情预测",
      greeting: "帮你分析走势、资讯与行情预测。",
      placeholder: "输入品种或问题…",
      send: "发送",
      waiting: "分析中…",
      failed: "预测失败，请稍后再试。",
      limit: "次数已用尽",
      qualification: "申请完整资格",
      qrLoading: "正在获取申请入口…",
      qrUnavailable: "暂时无法获取申请入口。",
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
      askLabel: "發送預測",
      questions: [
        "預測 COMEX 黃金走勢，給出支撐位、阻力位與理由。",
        "BTC/USDT 關鍵支撐、阻力位在哪？",
        "哪些美國數據（CPI、非農、FOMC）會影響 EUR/USD？",
        "MA20 上穿 MA60，如何確認有效突破？給出 3 個條件。",
        "輝達走勢如何？關鍵價位和驅動因素是什麼？",
        "WTI 原油停損怎麼設比較合理？",
        "EUR/USD 區間還是趨勢？給出關鍵點位與失效條件。",
        "總結 BTC/ETH 的主要利多與利空。",
        "震盪行情裡趨勢策略怎麼減少回撤？給出 3 條規則。",
        "高波動品種單筆倉位怎麼控制？按 1%~2% 風險法則說明。",
        "黃金走勢如何？給出關鍵點位。",
        "美股科技股偏強還是偏弱？",
        "美元指數走勢預測。",
        "原油市場有哪些關鍵消息？",
        "比特幣行情怎麼走？",
      ],
    },
    home: {
      heroTitle: "快速掌握全球行情",
      heroDescription:
        "全球 9 大市場即時報價，24 小時 AI 策略學習與行情洞察。",
      learnMore: "瞭解更多",
      aiTitle: "AI 量化交易，多因子模型驅動。",
      aiBody:
        "深度學習與時序預測即時追蹤全球量價因子，捕捉突破、均值回歸與波動異動，生成交易訊號，並嵌入倉位管理與回撤風控。",
      aiImageAlt: "AI 量化交易",
      quant: {
        title: "量化模型",
        prev: "上一個模型",
        next: "下一個模型",
        items: [
          { key: "perp", tag: "CRYPTO PERP", title: "加密永續套利", body: "永續資金費率年化收益，疊加基差 z-score 衡量偏離。" },
          { key: "equity", tag: "US EQUITY", title: "美股多因子", body: "12 個月動能、品質與波動率三因子標準化後合成打分。" },
          { key: "metals", tag: "GOLD / SILVER", title: "金銀比均值回歸", body: "金銀對數比的偏離與回歸速度，半衰期決定持有週期。" },
          { key: "cta", tag: "COMMODITY CTA", title: "商品期貨 CTA", body: "多週期時序動能截面打分，疊加展期收益合成訊號。" },
          { key: "g10fx", tag: "G10 FX", title: "G10 外匯", body: "3 個月利差套息與 12 個月匯率動能標準化合成打分。" },
        ],
      },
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
            "資訊的民主化讓主動投資更難，我們必須更多依託大數據、AI、因子與模型。",
          name: "賴瑞·芬克",
          role: "貝萊德董事長兼 CEO",
          english: "Larry Fink — Chairman and CEO, BlackRock",
        },
        {
          quote:
            "AI 及其資料對未來的成功至關重要，已幫助我們降低風險、優化執行與組合建構。",
          name: "傑米·戴蒙",
          role: "摩根大通董事長兼 CEO",
          english: "Jamie Dimon — Chairman and CEO, JPMorgan Chase",
        },
        {
          quote:
            "機器學習擅長未來幾分鐘的短線交易，但一到一兩年週期就會失效。",
          name: "肯·葛瑞芬",
          role: "城堡投資創辦人兼 CEO",
          english: "Ken Griffin — Founder and CEO, Citadel",
        },
      ],
    },
    ecosystem: {
      eyebrow: "THE ECOSYSTEM",
      title: "未來生態",
      description: "走勢、資訊與 AI 行情預測。",
      demo: {
        label: "策略手冊",
        caption: "五類資產量化交易策略手冊，支援線上預覽與 PDF 下載。",
        download: "下載 PDF",
      },
      stats: [
        { value: "9", label: "大市場", hint: "分類覆蓋" },
        { value: "2s", label: "即時推送", hint: "行情與 K 線" },
        { value: "6", label: "K 線週期", hint: "1 分鐘至日線" },
        { value: "3", label: "站點語言", hint: "簡中 / 繁中 / EN" },
      ],
      modules: {
        title: "生態模組",
        description: "從行情到預測，再到學習與交流，六個模組連成完整閉環。",
        open: "進入",
        items: [
          { key: "markets", title: "全球市場", body: "9 大市場分類，股票、外匯、加密與商品一屏總覽。", meta: "9 MARKETS", href: "/markets" },
          { key: "quotes", title: "即時行情", body: "真實數據源 2 秒級刷新，漲跌與漲跌幅即時同步。", meta: "2S LIVE", href: "/quotes" },
          { key: "kline", title: "K 線與預測", body: "6 個週期 K 線即時推送，一鍵讓 AI 給出關鍵價位。", meta: "6 TIMEFRAMES", href: "/quotes" },
          { key: "strategies", title: "策略學習", body: "AI 拆解市場訊號與風險因子，看懂變化背後的驅動。", meta: "AI STRATEGIES", href: "/strategies" },
          { key: "insights", title: "前沿資訊", body: "市場動態與產業資訊，持續更新。", meta: "INSIGHTS", href: "/insights" },
          { key: "careers", title: "社群與應用", body: "加入社群交流觀點，下載行動端隨時看盤。", meta: "COMMUNITY", href: "/careers" },
        ],
      },
      roadmap: {
        title: "未來路線圖",
        description: "從現在到下一步，Tickforge X 會往哪裡走。",
        note: "路線圖為目前規劃方向，可能隨進展調整。",
        phases: [
          { phase: "PHASE 01", status: "已上線", tone: "done", title: "即時數據底座", items: ["全球 9 大市場行情接入", "K 線 2 秒級 SSE 即時推送", "簡體 / 繁體 / English 三語"] },
          { phase: "PHASE 02", status: "已上線", tone: "done", title: "AI 與內容", items: ["AI 行情預測助手", "策略學習與前沿資訊", "行動端應用與社群入口"] },
          { phase: "PHASE 03", status: "進行中", tone: "now", title: "更全的即時覆蓋", items: ["更多市場品種接入秒級報價", "自選列表與價格提醒", "策略回測與訊號推送"] },
          { phase: "PHASE 04", status: "規劃中", tone: "next", title: "開放的策略生態", items: ["社群策略分享與訂閱", "開放 API 與數據訂閱", "個人化工作台"] },
        ],
      },
      steps: {
        title: "三步上手",
        description: "看完行情，順手問一句 AI。",
        items: [
          { step: "01", title: "看行情", body: "在「行情」裡選一個品種，打開 2 秒級即時 K 線。" },
          { step: "02", title: "問 AI", body: "點擊提示詞卡片，AI 助手會分析支撐、阻力與失效條件。" },
          { step: "03", title: "學策略", body: "在「學習」與「資訊」裡複盤圖形、因子與風險控制。" },
        ],
      },
      prompts: {
        title: "AI 提示詞範例",
        description: "挑一條現成的提示詞，看看 AI 如何給出結構化的預測。",
        hint: "點擊「發送預測」，提示詞會自動填入右下角的 AI 助手。",
      },
    },
    quotes: {
      eyebrow: "LIVE QUOTES",
      title: "行情列表",
      description: "全球市場即時價格與漲跌。",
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
      description: (name) => `${name} 歷史 K 線與即時行情。`,
      fields: {
        change: "漲跌",
        rate: "漲跌幅",
        status: "狀態",
      },
      ask: {
        title: "行情預測",
        askLabel: "預測",
        prompts: (name) => [
          `[角色] 你是一名冷靜的盤面風控員，專門幫交易員在情緒上頭時潑冷水。\n[輸入] 標的：${name}；當前異動表現：[如 5分鐘放量拉升 4%，突破前高 XX]；量能與板塊情況：[如 成交量較均量放大 2 倍，同行多數橫盤]。\n[任務]\n1. 列出支持「真突破」的 3 個盤面確認條件（量價配合、回踩承接、板塊共振等）。\n2. 列出暗示「誘多/假突破」的 3 個危險信號（背離、長上影、孤軍奮戰等）。\n3. 如果我現在還沒進場，給出「不追高」的 2 種右側確認等法（如回踩不破、二次放量），並說明放棄交易的底線。`,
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
        connected: "即時已連線",
        connecting: "連線即時行情…",
        loading: "載入 K 線…",
        empty: "暫無 K 線資料",
        ariaLabel: (code) => `${code} K 線圖`,
        streamError: "即時連線中斷，圖表會嘗試繼續更新。",
      },
    },
    strategies: {
      eyebrow: "AI STRATEGIES",
      title: "策略學習",
      description:
        "AI 梳理市場訊號與風險因子，看懂變化背後的驅動。",
      list: {
        loading: "正在載入策略…",
        failed: "載入失敗，請重試。",
        empty: "暫無策略內容。",
      },
      detail: {
        eyebrow: "STRATEGY LEARNING",
        fallbackTitle: "策略詳情",
        loading: "正在載入策略…",
        failed: "載入失敗，請重試。",
        back: "返回",
        params: "策略參數",
      },
    },
    insights: {
      eyebrow: "PEOPLE & INSIGHTS",
      title: "前沿資訊",
      description: "市場動態與行業資訊。",
      list: {
        loading: "正在載入資訊…",
        failed: "載入失敗，請重試。",
        empty: "暫無資訊。",
        more: "載入更多",
      },
      detail: {
        fallbackTitle: "資訊詳情",
        back: "返回",
      },
    },
    careers: {
      eyebrow: "JOIN TICKFORGE X",
      title: "把全球市場裝進口袋",
      description: "市場動態、行情與 AI 洞察，與交易者和開發者直接交流。",
      heroAlt: "Tickforge X 應用程式",
      heroEyebrow: "TICKFORGE X MOBILE",
      heroTitle: "市場變化，隨時在手",
      heroDescription: "一個應用程式，連結全球行情、市場資訊與智慧分析。",
      communityLabel: "加入社區",
      communityDescription: "交流行情觀點與策略，取得產品進展。",
      communityAction: "加入社區",
      communitySubject: "加入社區",
      developerLabel: "聯絡開發者",
      developerDescription: "功能建議、問題回報或合作，直接聯絡開發者。",
      developerAction: "聯絡開發者",
      developerSubject: "聯絡開發者",
      downloadTitle: "下載應用程式",
      downloadDescription: "Android 與 Apple 共用，隨時掌握行情與 AI 洞察。",
      downloadLabel: "下載",
      contactDownload: "聯絡我們取得下載方式",
      downloadSubject: "應用程式下載",
      help: "下載或安裝遇到問題？聯絡",
    },
    supportChat: {
      open: "行情預測",
      title: "行情預測",
      greeting: "幫你分析走勢、資訊與行情預測。",
      placeholder: "輸入品種或問題…",
      send: "發送",
      waiting: "分析中…",
      failed: "預測失敗，請稍後再試。",
      limit: "次數已用盡",
      qualification: "申請完整資格",
      qrLoading: "正在取得申請入口…",
      qrUnavailable: "暫時無法取得申請入口。",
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
      askLabel: "Predict now",
      questions: [
        "Predict COMEX gold with support, resistance and reasoning.",
        "Key BTC/USDT support and resistance levels?",
        "Which US data (CPI, NFP, FOMC) could move EUR/USD?",
        "MA20 crosses above MA60: how to confirm a real breakout? Give 3 rules.",
        "How is NVIDIA moving? Key levels and drivers?",
        "Where should a WTI stop loss sit?",
        "Is EUR/USD ranging or trending? Key levels and invalidation.",
        "Summarize the main bullish and bearish BTC/ETH news.",
        "How can trend strategies cut drawdowns in choppy markets? Give 3 rules.",
        "How big should one high-volatility position be? Use the 1%-2% risk rule.",
        "Gold outlook with key levels?",
        "Are US tech stocks strong or weak?",
        "Dollar index outlook?",
        "Key crude oil news?",
        "How is Bitcoin moving?",
      ],
    },
    home: {
      heroTitle: "Read global markets at a glance",
      heroDescription:
        "Live quotes across 9 global markets, with 24/7 AI strategy learning and market insight.",
      learnMore: "Learn more",
      aiTitle:
        "AI quant trading, powered by multi-factor models.",
      aiBody:
        "Deep learning and time-series forecasting track global price and volume factors in real time, capture breakouts, mean reversion and volatility moves, and generate high-confidence signals with position sizing and drawdown controls.",
      aiImageAlt: "AI quant trading",
      quant: {
        title: "Quant models",
        prev: "Previous model",
        next: "Next model",
        items: [
          { key: "perp", tag: "CRYPTO PERP", title: "Crypto perp arb", body: "Annualised funding yield plus a basis z-score to size the spread." },
          { key: "equity", tag: "US EQUITY", title: "US multi-factor", body: "Momentum, quality and volatility z-scored into a monthly score." },
          { key: "metals", tag: "GOLD / SILVER", title: "Gold / silver reversion", body: "Gold-silver log-ratio deviation; half-life sets the holding window." },
          { key: "cta", tag: "COMMODITY CTA", title: "Commodity CTA", body: "Multi-horizon momentum scored cross-sectionally, blended with carry." },
          { key: "g10fx", tag: "G10 FX", title: "G10 FX", body: "Rate carry plus 12-month FX momentum, z-scored into one score." },
        ],
      },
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
            "Information democratization has made active investing much harder. We must lean more on big data, AI, factors and models.",
          name: "Larry Fink",
          role: "Chairman and CEO, BlackRock",
          english: "Larry Fink — Chairman and CEO, BlackRock",
        },
        {
          quote:
            "AI and its data are critical to future success. It has cut risk and improved execution and portfolio construction.",
          name: "Jamie Dimon",
          role: "Chairman and CEO, JPMorgan Chase",
          english: "Jamie Dimon — Chairman and CEO, JPMorgan Chase",
        },
        {
          quote:
            "Machine learning excels in the next few minutes, but breaks down over one-to-two-year horizons.",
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
        "Trends, news, and AI market forecasts.",
      demo: {
        label: "Strategy handbook",
        caption: "The Five-Asset Quantitative Trading Strategy Handbook, preview it online or download the PDF.",
        download: "Download PDF",
      },
      stats: [
        { value: "9", label: "Market groups", hint: "Covered" },
        { value: "2s", label: "Live updates", hint: "Quotes & candles" },
        { value: "6", label: "Timeframes", hint: "1m to 1D" },
        { value: "3", label: "Languages", hint: "简体 / 繁體 / EN" },
      ],
      modules: {
        title: "Ecosystem modules",
        description: "Six modules — quotes, forecasts, learning and community — connected in one loop.",
        open: "Open",
        items: [
          { key: "markets", title: "Global markets", body: "Nine market groups — stocks, FX, crypto and commodities — on one screen.", meta: "9 MARKETS", href: "/markets" },
          { key: "quotes", title: "Live quotes", body: "Real data sources refreshed every 2 seconds.", meta: "2S LIVE", href: "/quotes" },
          { key: "kline", title: "Candles & AI calls", body: "Six timeframes streamed live; ask AI for key levels in one tap.", meta: "6 TIMEFRAMES", href: "/quotes" },
          { key: "strategies", title: "Strategy learning", body: "AI unpacks signals and risk factors so you see what drives the move.", meta: "AI STRATEGIES", href: "/strategies" },
          { key: "insights", title: "Insights", body: "Market moves and industry news, continuously updated.", meta: "INSIGHTS", href: "/insights" },
          { key: "careers", title: "Community & app", body: "Join the community and take the markets with you on mobile.", meta: "COMMUNITY", href: "/careers" },
        ],
      },
      roadmap: {
        title: "Roadmap",
        description: "Where Tickforge X goes from here.",
        note: "Plans may shift as work progresses.",
        phases: [
          { phase: "PHASE 01", status: "Shipped", tone: "done", title: "Live data foundation", items: ["Nine global market groups connected", "2-second SSE candle streaming", "Simplified / Traditional Chinese / English"] },
          { phase: "PHASE 02", status: "Shipped", tone: "done", title: "AI & content", items: ["AI market forecast assistant", "Strategy learning and insights", "Mobile app and community access"] },
          { phase: "PHASE 03", status: "In progress", tone: "now", title: "Broader live coverage", items: ["More symbols on second-level quotes", "Watchlists and price alerts", "Strategy backtests and signal alerts"] },
          { phase: "PHASE 04", status: "Planned", tone: "next", title: "Open strategy ecosystem", items: ["Community strategy sharing and subscriptions", "Open API and data subscriptions", "A personalised workspace"] },
        ],
      },
      steps: {
        title: "Three steps in",
        description: "Read the market, ask AI, learn the playbook.",
        items: [
          { step: "01", title: "Read the market", body: "Pick a symbol in Quotes and open a 2-second live candle chart." },
          { step: "02", title: "Ask AI", body: "Tap a prompt card and the AI assistant maps support, resistance and invalidation." },
          { step: "03", title: "Learn the playbook", body: "Review patterns, factors and risk control in Learn and Insights." },
        ],
      },
      prompts: {
        title: "AI prompt examples",
        description: "Pick a ready-made prompt and see how AI structures a forecast.",
        hint: "Tap “Predict now” to drop the prompt into the assistant at the bottom right.",
      },
    },
    quotes: {
      eyebrow: "LIVE QUOTES",
      title: "Market quotes",
      description:
        "Live global prices and moves.",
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
      description: (name) => `Candles and live price for ${name}.`,
      fields: {
        change: "Change",
        rate: "Change %",
        status: "Status",
      },
      ask: {
        title: "Market prediction",
        askLabel: "Predict",
        prompts: (name) => [
          `[Role] You are a calm market risk controller who talks traders down when emotions run high.\n[Input] Symbol: ${name}; Current move: [e.g. 5-min volume surge +4%, broke prior high XX]; Volume & sector: [e.g. volume 2x average, peers mostly flat].\n[Task]\n1. List 3 confirmation conditions for a real breakout (volume-price alignment, retest support, sector resonance, etc.).\n2. List 3 warning signs of a bull trap / fake breakout (divergence, long upper wick, moving alone, etc.).\n3. If I have not entered yet, give 2 right-side confirmations to avoid chasing (e.g. hold on retest, second volume expansion) and define when to walk away.`,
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
        connected: "Live connected",
        connecting: "Connecting…",
        loading: "Loading…",
        empty: "No data",
        ariaLabel: (code) => `${code} candlestick chart`,
        streamError:
          "Live data interrupted; retrying…",
      },
    },
    strategies: {
      eyebrow: "AI STRATEGIES",
      title: "Strategy learning",
      description:
        "AI maps market signals and risk factors to show what drives change.",
      list: {
        loading: "Loading strategies…",
        failed: "Failed to load. Try again.",
        empty: "No strategies available.",
      },
      detail: {
        eyebrow: "STRATEGY LEARNING",
        fallbackTitle: "Strategy details",
        loading: "Loading strategy…",
        failed: "Failed to load. Try again.",
        back: "Back",
        params: "Parameters",
      },
    },
    insights: {
      eyebrow: "PEOPLE & INSIGHTS",
      title: "Insights",
      description: "Market moves and industry news.",
      list: {
        loading: "Loading news…",
        failed: "Failed to load. Try again.",
        empty: "No news available.",
        more: "Load more",
      },
      detail: {
        fallbackTitle: "Insight detail",
        back: "Back",
      },
    },
    careers: {
      eyebrow: "JOIN TICKFORGE X",
      title: "Global markets in your pocket",
      description: "Market moves, quotes and AI insights, with direct access to traders and the developer team.",
      heroAlt: "Tickforge X mobile app",
      heroEyebrow: "TICKFORGE X MOBILE",
      heroTitle: "Stay close to every market move",
      heroDescription: "Global quotes, market news, and intelligent insights in one app.",
      communityLabel: "Join the community",
      communityDescription: "Share views and strategies, and get product updates first.",
      communityAction: "Join the community",
      communitySubject: "Join the community",
      developerLabel: "Contact the developer",
      developerDescription: "Feature requests, bugs or partnerships: contact the developer.",
      developerAction: "Contact the developer",
      developerSubject: "Contact the developer",
      downloadTitle: "Download the app",
      downloadDescription: "One build for Android and Apple — follow markets and AI insights.",
      downloadLabel: "Download",
      contactDownload: "Contact us for download access",
      downloadSubject: "App download",
      help: "Need help downloading or installing? Contact",
    },
    supportChat: {
      open: "Market Prediction",
      title: "Market Prediction",
      greeting: "Trends, news, and market forecasts.",
      placeholder: "Symbol or question…",
      send: "Send",
      waiting: "Analyzing…",
      failed: "Prediction failed. Try again later.",
      limit: "Limit reached",
      qualification: "Apply for full access",
      qrLoading: "Loading application link…",
      qrUnavailable: "Application link unavailable.",
      openLogin: "Open application",
      close: "Close",
    },
  },
};
