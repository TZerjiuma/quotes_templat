"use client";

import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { PageLayout } from "@/components/section-pages/page-layout";
import { MarketTabs } from "./market-tabs";
import { marketDictionary } from "@/lib/i18n/market";

export default function MarketsPage() {
  const { language: lang } = useSiteLanguage();
  const copy = marketDictionary[lang];

  return (
    <PageLayout
      activePath="/markets"
      eyebrow="GLOBAL MARKETS"
      title={copy.pageTitle}
      description={copy.pageDescription}
    >
      <MarketTabs lang={lang} />
    </PageLayout>
  );
}
