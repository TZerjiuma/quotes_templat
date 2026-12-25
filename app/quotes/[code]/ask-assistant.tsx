"use client";

import { useMemo } from "react";
import { PromptCards } from "@/components/section-pages/prompt-cards";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";

export function AskAssistant({ code, name }: { code: string; name: string }) {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].quoteDetail.ask;
  const prompts = useMemo(() => copy.prompts(name, code), [copy, name, code]);

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-white/90">{copy.title}</h2>
      <PromptCards questions={prompts} askLabel={copy.askLabel} autoSend />
    </section>
  );
}
