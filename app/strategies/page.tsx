"use client";

import { PageLayout } from "@/components/section-pages/page-layout";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";
import { StrategiesList } from "./strategies-list";

export default function StrategiesPage() {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].strategies;

  return (
    <PageLayout
      activePath="/strategies"
      eyebrow={copy.eyebrow}
      title={copy.title}
      description={copy.description}
    >
      <StrategiesList />
    </PageLayout>
  );
}
