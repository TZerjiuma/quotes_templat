"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Download,
  Globe,
  LineChart,
  Newspaper,
  Users,
  type LucideIcon,
} from "lucide-react";
import { PageLayout } from "@/components/section-pages/page-layout";
import { PromptCards } from "@/components/section-pages/prompt-cards";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";

const MODULE_ICONS: Record<string, LucideIcon> = {
  markets: Globe,
  quotes: Activity,
  kline: LineChart,
  strategies: BookOpen,
  insights: Newspaper,
  careers: Users,
};

const STATUS_TONES: Record<"done" | "now" | "next", string> = {
  done: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  now: "border-cyan-300/40 bg-cyan-300/10 text-cyan-200",
  next: "border-white/15 bg-white/[0.06] text-white/55",
};

// 策略手册在线预览与 PDF 下载：按站点语言切换 zh_cn / zh_tw / en，前缀一致只换后缀
const HANDBOOK_BASE = "https://dns.oneboat.io/uploads/TickforgeX";

function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/75">{kicker}</p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h2>
      {description ? (
        <p className="mt-2 min-h-[48px] max-w-2xl text-sm leading-6 text-white/55">{description}</p>
      ) : null}
    </div>
  );
}

export default function EcosystemPage() {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].ecosystem;
  const handbookHtmlUrl = `${HANDBOOK_BASE}/${language}.html`;
  const handbookPdfUrl = `${HANDBOOK_BASE}/${language}.pdf`;

  return (
    <PageLayout activePath="/ecosystem" eyebrow={copy.eyebrow} title={copy.title} description={copy.description}>
      <div className="space-y-16">

        {/* 策略手册（在线预览 + PDF 下载） */}
        <section aria-label={copy.demo.label}>
          <SectionHeading kicker="HANDBOOK" title={copy.demo.label} description={copy.demo.caption} />
          <div className="mx-auto w-full max-w-3xl rounded-2xl border border-white/[0.08] bg-[#1b1b1b] p-3 shadow-xl sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f04444]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f5bd27]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28b94b]" />
              </div>
              <a
                href={handbookPdfUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/85 transition hover:border-cyan-300/40 hover:bg-white/[0.1] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.demo.download}
              </a>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-black">
              <iframe
                key={language}
                src={handbookHtmlUrl}
                title={copy.demo.label}
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-[min(70vh,760px)] min-h-[420px] w-full"
              />
            </div>
          </div>
        </section>

        {/* 关键数字 */}
        <section>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {copy.stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-5">
                <p className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{stat.value}</p>
                <p className="mt-2 text-sm font-medium text-white/80">{stat.label}</p>
                <p className="mt-1 min-h-[20px] text-xs leading-5 text-white/45">{stat.hint}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 生态模块 */}
        <section aria-label={copy.modules.title}>
          <SectionHeading kicker="MODULES" title={copy.modules.title} description={copy.modules.description} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copy.modules.items.map((item) => {
              const Icon = MODULE_ICONS[item.key] ?? Globe;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#1b1b1b] p-5 transition hover:border-cyan-300/30 hover:bg-[#1f1f1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-cyan-200 ring-1 ring-white/10">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium tracking-[0.16em] text-white/35">{item.meta}</span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold leading-6 text-white/90">{item.title}</h3>
                  <p className="mt-2 line-clamp-2 min-h-[48px] text-sm leading-6 text-white/55">{item.body}</p>
                  <span className="mt-auto inline-flex min-h-[20px] items-center gap-1 pt-4 text-sm font-medium text-cyan-200/80 transition group-hover:text-cyan-200">
                    {copy.modules.open}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 路线图 */}
        <section aria-label={copy.roadmap.title}>
          <SectionHeading kicker="ROADMAP" title={copy.roadmap.title} description={copy.roadmap.description} />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {copy.roadmap.phases.map((phase) => (
              <article
                key={phase.phase}
                className={`flex flex-col rounded-2xl border bg-[#1b1b1b] p-5 ${
                  phase.tone === "now" ? "border-cyan-300/25" : "border-white/[0.08]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium tracking-[0.16em] text-white/40">{phase.phase}</span>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${STATUS_TONES[phase.tone]}`}
                  >
                    {phase.status}
                  </span>
                </div>
                <h3 className="mt-4 min-h-[28px] text-base font-semibold leading-6 text-white/90">{phase.title}</h3>
                <ul className="mt-3 space-y-2">
                  {phase.items.map((item) => (
                    <li key={item} className="flex min-h-[40px] items-start gap-2 text-sm leading-5 text-white/60">
                      <span
                        className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${phase.tone === "next" ? "bg-white/25" : "bg-cyan-300/60"}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-3 min-h-[20px] text-xs leading-5 text-white/40">{copy.roadmap.note}</p>
        </section>

        {/* 三步上手 */}
        <section aria-label={copy.steps.title}>
          <SectionHeading kicker="HOW IT WORKS" title={copy.steps.title} description={copy.steps.description} />
          <ol className="grid gap-4 md:grid-cols-3">
            {copy.steps.items.map((item) => (
              <li key={item.step} className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-sm font-semibold tracking-wider text-cyan-200">
                  {item.step}
                </span>
                <h3 className="mt-4 min-h-[28px] text-base font-semibold leading-6 text-white/90">{item.title}</h3>
                <p className="mt-2 min-h-[72px] text-sm leading-6 text-white/55">{item.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 提示词示例 */}
        <section aria-label={copy.prompts.title}>
          <SectionHeading kicker="PROMPTS" title={copy.prompts.title} description={copy.prompts.description} />
          <PromptCards />
          <p className="mt-4 min-h-[20px] text-center text-xs leading-5 text-white/40">{copy.prompts.hint}</p>
        </section>

      </div>
    </PageLayout>
  );
}
