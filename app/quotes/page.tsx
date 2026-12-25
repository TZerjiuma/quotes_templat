"use client";

import { Suspense } from "react";
import { PageLayout } from "@/components/section-pages/page-layout";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";
import { MarketQuotes } from "./market-quotes";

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
      <Suspense fallback={null}>
        <MarketQuotes />
      </Suspense>
    </PageLayout>
  );
}
