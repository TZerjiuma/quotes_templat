"use client";

import { Suspense } from "react";
import { PageLayout } from "@/components/section-pages/page-layout";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";
import { marketDictionary } from "@/lib/i18n/market";
import { MarketQuotes, MarketQuotesSkeleton } from "./market-quotes";

export default function QuotesPage() {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].quotes;

  return (
    <PageLayout
      activePath="/quotes"
      eyebrow={copy.eyebrow}
      title={copy.title}
      description={copy.description}
    >
      <Suspense fallback={<MarketQuotesSkeleton lang={language} label={marketDictionary[language].loading} />}>
        <MarketQuotes />
      </Suspense>
    </PageLayout>
  );
}
