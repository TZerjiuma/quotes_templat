"use client";

import { PageLayout } from "@/components/section-pages/page-layout";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";
import { InsightsList } from "./insights-list";

export default function InsightsPage() {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].insights;

  return (
    <PageLayout
      activePath="/insights"
      eyebrow={copy.eyebrow}
      title={copy.title}
      description={copy.description}
    >
      <InsightsList />
    </PageLayout>
  );
}
