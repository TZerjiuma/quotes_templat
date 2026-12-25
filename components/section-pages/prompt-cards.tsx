"use client";

import { useSiteLanguage } from "./language-provider";
import { pageDictionary } from "@/lib/i18n/pages";

export function PromptCards({
  questions,
  askLabel,
  autoSend = false,
}: {
  questions?: readonly string[];
  askLabel?: string;
  autoSend?: boolean;
} = {}) {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].promptCards;
  const list = questions ?? copy.questions;
  const label = askLabel ?? copy.askLabel;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-3">
      {list.map((question) => (
        <article key={question} className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1b1b1b] shadow-lg">
          <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f04444]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f5bd27]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28b94b]" />
          </div>
          <div className="flex items-center justify-between gap-4 bg-[#151515] p-4 sm:p-5">
            <p className="min-w-0 flex-1 text-sm font-medium leading-6 text-white/75">{question}</p>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("x-assistant:fill-prompt", { detail: { prompt: question, autoSend } }))}
              className="shrink-0 rounded-lg bg-white/[0.12] px-3 py-2 text-sm text-white/85 transition hover:bg-white/[0.18]"
            >
              {label}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
