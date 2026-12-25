"use client";

import { ArrowDownToLine, Mail, Smartphone, Users } from "lucide-react";
import { PageLayout } from "@/components/section-pages/page-layout";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";

type Props = {
  androidUrl?: string;
  iosUrl?: string;
  communityUrl?: string;
  developerEmail?: string;
};

export function DownloadPageContent({
  androidUrl,
  iosUrl,
  communityUrl,
  developerEmail,
}: Props) {
  const { language } = useSiteLanguage();
  const text = pageDictionary[language].careers;
  const devEmail = developerEmail || "business@oneboat.io";
  const communityMailto = `mailto:${devEmail}?subject=${encodeURIComponent(text.communitySubject)}`;
  const developerMailto = `mailto:${devEmail}?subject=${encodeURIComponent(text.developerSubject)}`;
  const downloadUrl = androidUrl || iosUrl;
  const downloadMailto = `mailto:${devEmail}?subject=${encodeURIComponent(text.downloadSubject)}`;

  return (
    <PageLayout
      activePath="/careers"
      eyebrow={text.eyebrow}
      title={text.title}
      description={text.description}
    >
      <div className="space-y-8">
        <section className="relative isolate flex min-h-56 items-end overflow-hidden rounded-3xl border border-white/10 bg-[#10151d] p-6 sm:min-h-72 sm:p-10">
          <img
            src="https://dns.oneboat.io/uploads/icon/images/banner.jpg"
            alt={text.heroAlt}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/45 to-black/10" />
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
              {text.heroEyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-4xl">
              {text.heroTitle}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-white/75 sm:text-base">
              {text.heroDescription}
            </p>
          </div>
        </section>

        <div className="mx-auto w-full max-w-2xl space-y-4">
          <article className="group rounded-3xl border border-white/10 bg-white/[0.035] p-6 transition hover:border-cyan-200/30 hover:bg-white/[0.055] sm:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-cyan-100">
                <Users className="h-5 w-5" />
              </span>
              <h3 className="text-2xl font-semibold text-white">
                {text.communityLabel}
              </h3>
            </div>
            <p className="mt-5 leading-7 text-white/65">
              {text.communityDescription}
            </p>
            <a
              href={communityUrl || communityMailto}
              {...(communityUrl ? { target: "_blank", rel: "noreferrer" } : {})}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Users className="h-4 w-4" />
              {text.communityAction}
            </a>
          </article>

          <article className="group rounded-3xl border border-white/10 bg-white/[0.035] p-6 transition hover:border-cyan-200/30 hover:bg-white/[0.055] sm:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-cyan-100">
                <Mail className="h-5 w-5" />
              </span>
              <h3 className="text-2xl font-semibold text-white">
                {text.developerLabel}
              </h3>
            </div>
            <p className="mt-5 leading-7 text-white/65">
              {text.developerDescription}
            </p>
            <a
              href={developerMailto}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              {text.developerAction}
            </a>
          </article>
        </div>

        <section className="mx-auto w-full max-w-2xl rounded-3xl border border-white/10 bg-white/[0.035] p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-cyan-100">
              <Smartphone className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-2xl font-semibold text-white">
                {text.downloadTitle}
              </h3>
            </div>
          </div>
          <p className="mt-5 max-w-md leading-7 text-white/65">
            {text.downloadDescription}
          </p>
          <a
            href={downloadUrl || downloadMailto}
            {...(downloadUrl ? { target: "_blank", rel: "noreferrer" } : {})}
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-black transition hover:bg-cyan-100"
          >
            <ArrowDownToLine className="h-4 w-4" />
            {downloadUrl ? text.downloadLabel : text.contactDownload}
          </a>
        </section>

        <p className="text-center text-sm text-white/40">
          {text.help}{" "}
          <a
            href={`mailto:${devEmail}`}
            className="text-white/70 underline decoration-white/25 underline-offset-4 hover:text-white"
          >
            {devEmail}
          </a>
        </p>
      </div>
    </PageLayout>
  );
}
