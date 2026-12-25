"use client";

import { useSiteLanguage } from "./language-provider";
import { pageDictionary } from "@/lib/i18n/pages";
import { withBasePath } from "@/lib/base-path";

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].footer;
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const sourceSiteUrl = process.env.NEXT_PUBLIC_SOURCE_SITE_URL?.trim() || "https://oneboat.io";
  const sourceSiteLabel = sourceSiteUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "");

  return (
    <footer className={`relative z-10 w-full border-t border-white/10 bg-[#080a0e] ${compact ? "px-5 py-3" : "px-4 py-5 sm:px-6 sm:py-6 md:px-10 lg:px-12"}`}>
      <div className="mx-auto grid min-w-0 max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <section className="min-w-0">
          <a href={withBasePath("/")} className="text-base font-bold text-white">Tickforge X</a>

        </section>

        {!compact && contactEmail && (
          <section className="min-w-0 text-xs leading-5 text-white/45">
            <h2 className="mb-1 font-medium text-white/70">{copy.contact}</h2>
            <a className="break-all transition hover:text-white" href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </section>
        )}

        <section className="min-w-0 text-[11px] leading-5 text-white/35">
          <p>© {new Date().getFullYear()} Tickforge X. All rights reserved.</p>
          <p>{copy.disclaimer}</p>
          <p>
            {copy.source}
            <a href={sourceSiteUrl} target="_blank" rel="noreferrer" className="text-white/55 underline decoration-white/20 underline-offset-4 transition hover:text-white">
              {sourceSiteLabel}
            </a>
          </p>
        </section>
      </div>
    </footer>
  );
}
