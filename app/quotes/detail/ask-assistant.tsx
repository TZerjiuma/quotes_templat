"use client";

import { useMemo } from "react";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";

export function AskAssistant({ name }: { code: string; name: string }) {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].quoteDetail.ask;
  const prompt = useMemo(() => copy.prompts(name)[0], [copy, name]);

  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("x-assistant:fill-prompt", {
            detail: { prompt, autoSend: false },
          }),
        )
      }
      className="w-full rounded-lg bg-white/[0.12] px-4 py-3 text-sm font-medium text-white/85 transition hover:bg-white/[0.18]"
    >
      {copy.askLabel}
    </button>
  );
}
