"use client";

import { Download } from "lucide-react";
import { PageLayout } from "@/components/section-pages/page-layout";
import { PromptCards } from "@/components/section-pages/prompt-cards";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";

// 策略手册在线预览与 PDF 下载：按站点语言切换 zh_cn / zh_tw / en，前缀一致只换后缀
const HANDBOOK_BASE = "https://dns.oneboat.io/uploads/TickforgeX";

export default function EcosystemPage() {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].ecosystem;
  const handbookHtmlUrl = `${HANDBOOK_BASE}/${language}.html`;
  const handbookPdfUrl = `${HANDBOOK_BASE}/${language}.pdf`;

  return (
    <PageLayout activePath="/ecosystem" eyebrow={copy.eyebrow} title={copy.title} description={copy.description}>
      <div className="space-y-6">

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

        <PromptCards />
      </div>
    </PageLayout>
  );
}
