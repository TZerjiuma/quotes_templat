"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/section-pages/page-layout";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";

export function InsightDetail({
  title,
  summary,
  source,
  publishedAt,
  image,
}: {
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  image: string;
}) {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].insights;
  const labels = copy.detail;
  const displayTitle = title || labels.fallbackTitle;

  return (
    <PageLayout
      activePath="/insights"
      eyebrow={copy.eyebrow}
      title={displayTitle}
      description={[source, publishedAt].filter(Boolean).join(" · ")}
      headerAction={
        <Button
          asChild
          variant="outline"
          size="sm"
          className="border-white/15 bg-white/[0.03] text-white/70 hover:bg-white/[0.06] hover:text-white"
        >
          <Link href="/insights">{labels.back}</Link>
        </Button>
      }
    >
      <article className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
        {image && /^https?:\/\//i.test(image) && (
          <img src={image} alt="" className="mb-6 max-h-96 w-full rounded-xl object-cover" />
        )}
        {summary ? (
          <p className="whitespace-pre-wrap text-base leading-8 text-white/75">{summary}</p>
        ) : (
          <p className="text-sm text-white/45">{copy.list.empty}</p>
        )}
      </article>
    </PageLayout>
  );
}
