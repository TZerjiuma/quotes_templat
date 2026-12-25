"use client";

import { PageLayout } from "@/components/section-pages/page-layout";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";
import { AskAssistant } from "./ask-assistant";
import { KlineBackButton, KlineChart, type KlineQuoteParams } from "./kline-chart";

export function QuoteDetail({
  code,
  name,
  quote,
}: {
  code: string;
  name: string;
  quote?: KlineQuoteParams;
}) {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].quoteDetail;

  return (
    <PageLayout
      activePath="/quotes"
      eyebrow={copy.eyebrow}
      title={name}
      description={copy.description(name)}
      headerAction={<KlineBackButton />}
    >
      <div className="space-y-6">
        <KlineChart code={code} quote={quote} />
        <AskAssistant code={code} name={name} />
      </div>
    </PageLayout>
  );
}
