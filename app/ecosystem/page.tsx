"use client";

import { PageLayout } from "@/components/section-pages/page-layout";
import { PromptCards } from "@/components/section-pages/prompt-cards";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";

export default function EcosystemPage() {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].ecosystem;

  return (
    <PageLayout activePath="/ecosystem" eyebrow={copy.eyebrow} title={copy.title} description={copy.description}>
      <div className="space-y-6">

        <div className="mx-auto w-full max-w-3xl rounded-2xl border border-white/[0.08] bg-[#1b1b1b] p-3 shadow-xl sm:p-4">
          <div className="mb-3 flex items-center gap-1.5 px-1" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f04444]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f5bd27]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28b94b]" />
          </div>
          <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-[#151515]">
            <div className="aspect-video w-full bg-black">
              <iframe
                src="https://dns.oneboat.io/uploads/icon/images/ads.mp4"
                title=""
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full"
              />
            </div>

          </div>
        </div>
        <PromptCards />
      </div>
    </PageLayout>
  );
}
