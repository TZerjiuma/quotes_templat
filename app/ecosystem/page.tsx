"use client";

import { PageLayout } from "@/components/section-pages/page-layout";
import { PromptCards } from "@/components/section-pages/prompt-cards";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";

// 右侧演示视频
const DEMO_VIDEO_URL = "https://dns.oneboat.io/uploads/video/x.mp4";

// 左侧「多因子交易算法」文案（按站点语言）
const FACTOR_COPY: Record<string, { eyebrow: string; title: string; body: string; points: string[] }> = {
  zh_cn: {
    eyebrow: "QUANT ALGORITHM",
    title: "多因子交易算法",
    body: "用多个独立因子刻画标的的收益来源，按 z-score 标准化后加权合成综合评分，按分数排序选股、定期调仓。",
    points: [
      "因子：动量、反转、波动、质量、估值、资金流",
      "标准化：截面 z-score 去极值，避免单因子主导",
      "合成：多因子加权打分，输出可解释的排序信号",
      "纪律：固定周期调仓，按评分买卖，不主观择时",
    ],
  },
  zh_tw: {
    eyebrow: "QUANT ALGORITHM",
    title: "多因子交易演算法",
    body: "以多個獨立因子刻畫標的的報酬來源，經 z-score 標準化後加權合成綜合評分，依分數排序選股、定期換股。",
    points: [
      "因子：動能、反轉、波動、品質、估值、資金流",
      "標準化：截面 z-score 去極值，避免單因子主導",
      "合成：多因子加權打分，輸出可解釋的排序訊號",
      "紀律：固定週期換股，依評分買賣，不主觀擇時",
    ],
  },
  en: {
    eyebrow: "QUANT ALGORITHM",
    title: "Multi-Factor Trading Algorithm",
    body: "Multiple independent factors describe where returns come from; each is z-scored and blended into one composite score used to rank and rebalance positions.",
    points: [
      "Factors: momentum, reversal, volatility, quality, valuation, flow",
      "Normalization: cross-sectional z-score with outlier clipping",
      "Composite: weighted multi-factor score, fully explainable ranking",
      "Discipline: fixed rebalance schedule, no discretionary timing",
    ],
  },
};

export default function EcosystemPage() {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].ecosystem;
  const factor = FACTOR_COPY[language] ?? FACTOR_COPY.zh_cn;

  return (
    <PageLayout activePath="/ecosystem" eyebrow={copy.eyebrow} title={copy.title} description={copy.description}>
      <div className="space-y-6">

        <div className="mx-auto w-full max-w-5xl">
          <div className="grid items-center gap-6 sm:gap-8 md:grid-cols-2">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/75">{factor.eyebrow}</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{factor.title}</h2>
              <p className="mt-3 text-sm leading-6 text-white/60">{factor.body}</p>
              <ul className="mt-5 space-y-2.5">
                {factor.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-white/70">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0">
              <video
                key={language}
                src={DEMO_VIDEO_URL}
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={factor.title}
                className="block h-auto w-full rounded-lg bg-black"
              />
            </div>
          </div>
        </div>

        <PromptCards />
      </div>
    </PageLayout>
  );
}
