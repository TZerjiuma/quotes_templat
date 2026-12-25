"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/section-pages/page-layout";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";
import { LoadingRegion, Skeleton } from "@/components/ui/skeleton";
import { apiUrl } from "@/lib/api-url";
import {
  PAGE_CACHE_TTL_MS,
  isPageCacheFresh,
  readPageCache,
  writePageCache,
} from "@/lib/page-cache";

type StrategyParam = { key: string; type?: string; default?: unknown; label?: string };
type Strategy = {
  id: number;
  title: string;
  summary?: string;
  risk_level?: string | number;
  image?: string;
  params?: StrategyParam[];
  content?: string;
};
type StrategyResponse = { code: number; msg: string; data: Strategy | null };
type ValidStrategyResponse = Omit<StrategyResponse, "data"> & { data: Strategy };

function isStrategyResponse(value: unknown): value is ValidStrategyResponse {
  if (!value || typeof value !== "object") return false;
  const payload = value as StrategyResponse;
  return payload.code === 200 && payload.data !== null && typeof payload.data === "object";
}

const copy = {
  zh_cn: pageDictionary.zh_cn.strategies.detail,
  zh_tw: pageDictionary.zh_tw.strategies.detail,
  en: pageDictionary.en.strategies.detail,
};

function InlineMarkdown({ text }: { text: string }) {
  const tokens = text.split(/(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\*[^*]+\*|_[^_]+_|\[[^\]]+\]\(https?:\/\/[^)]+\))/g);
  return <>{tokens.map((token, index) => {
    if ((token.startsWith("**") && token.endsWith("**")) || (token.startsWith("__") && token.endsWith("__"))) {
      return <strong key={index} className="font-semibold text-white">{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return <code key={index} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.9em] text-white/85">{token.slice(1, -1)}</code>;
    }
    if ((token.startsWith("*") && token.endsWith("*")) || (token.startsWith("_") && token.endsWith("_"))) {
      return <em key={index}>{token.slice(1, -1)}</em>;
    }
    const link = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (link) {
      return <a key={index} href={link[2]} target="_blank" rel="noreferrer" className="text-cyan-300 underline underline-offset-4">{link[1]}</a>;
    }
    return <span key={index}>{token}</span>;
  })}</>;
}

function MarkdownContent({ content }: { content: string }) {
  const blocks = useMemo(() => {
    const lines = content.replace(/\r/g, "").split("\n");
    const result: ReactNode[] = [];
    let paragraph: string[] = [];
    let list: string[] = [];
    let ordered = false;
    let code: string[] | null = null;
    let key = 0;

    const flushParagraph = () => {
      if (!paragraph.length) return;
      result.push(<p key={`p-${key++}`} className="whitespace-pre-wrap text-sm leading-7 text-white/70"><InlineMarkdown text={paragraph.join(" ")} /></p>);
      paragraph = [];
    };
    const flushList = () => {
      if (!list.length) return;
      const ListTag = ordered ? "ol" : "ul";
      result.push(<ListTag key={`list-${key++}`} className={`space-y-2 pl-6 text-sm leading-7 text-white/70 ${ordered ? "list-decimal" : "list-disc"}`}>{list.map((item, index) => <li key={index}><InlineMarkdown text={item} /></li>)}</ListTag>);
      list = [];
    };

    for (const line of lines) {
      if (line.trim().startsWith("```")) {
        flushParagraph();
        flushList();
        if (code) {
          result.push(<pre key={`code-${key++}`} className="overflow-x-auto rounded-xl border border-white/10 bg-black/30 p-4 text-xs leading-6 text-white/75"><code>{code.join("\n")}</code></pre>);
          code = null;
        } else code = [];
        continue;
      }
      if (code) {
        code.push(line);
        continue;
      }
      if (!line.trim()) {
        flushParagraph();
        flushList();
        continue;
      }
      const heading = line.match(/^(#{1,6})\s+(.+)$/);
      if (heading) {
        flushParagraph();
        flushList();
        const level = heading[1].length;
        const className = level <= 2 ? "text-xl font-semibold text-white" : "text-base font-semibold text-white/90";
        result.push(<h3 key={`h-${key++}`} className={className}><InlineMarkdown text={heading[2]} /></h3>);
        continue;
      }
      const listItem = line.match(/^\s*((?:[-*+])|(?:\d+\.))\s+(.+)$/);
      if (listItem) {
        flushParagraph();
        const nextOrdered = /^\d+\./.test(listItem[1]);
        if (list.length && nextOrdered !== ordered) flushList();
        ordered = nextOrdered;
        list.push(listItem[2]);
        continue;
      }
      flushList();
      const quote = line.match(/^>\s?(.*)$/);
      if (quote) {
        flushParagraph();
        result.push(<blockquote key={`q-${key++}`} className="border-l-2 border-white/20 pl-4 text-sm italic leading-7 text-white/60"><InlineMarkdown text={quote[1]} /></blockquote>);
        continue;
      }
      paragraph.push(line.trim());
    }
    flushParagraph();
    flushList();
    if (code) result.push(<pre key={`code-${key++}`} className="overflow-x-auto rounded-xl border border-white/10 bg-black/30 p-4 text-xs leading-6 text-white/75"><code>{code.join("\n")}</code></pre>);
    return result;
  }, [content]);

  return <div className="space-y-4">{blocks}</div>;
}

export function StrategyDetailPage({ id }: { id: string }) {
  const { language } = useSiteLanguage();
  const labels = copy[language];
  const [strategy, setStrategy] = useState<Strategy | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const cacheKey = `strategy:v1:${id}:${language}`;
    let hasCache = false;

    async function load() {
      setFailed(false);

      const cached = readPageCache(cacheKey, isStrategyResponse);
      if (cached) {
        hasCache = true;
        setStrategy(cached.payload.data);
        setLoading(false);
        if (isPageCacheFresh(cached, PAGE_CACHE_TTL_MS.strategies)) return;
      } else {
        setStrategy(null);
        setLoading(true);
      }

      try {
        const response = await fetch(apiUrl(`/api/market/strategies/${encodeURIComponent(id)}`), {
          signal: controller.signal,
          cache: "no-store",
          headers: { "X-Lang": language },
        });
        const payload = (await response.json()) as StrategyResponse;
        if (!response.ok || !isStrategyResponse(payload)) throw new Error(payload.msg);
        if (controller.signal.aborted) return;
        setStrategy(payload.data);
        writePageCache(cacheKey, payload);
      } catch {
        if (!controller.signal.aborted && !hasCache) setFailed(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [id, language]);

  return (
    <PageLayout
      activePath="/strategies"
      eyebrow={labels.eyebrow}
      title={strategy?.title ?? labels.fallbackTitle}
      description={strategy?.summary ?? ""}
      headerAction={
        <Button
          asChild
          variant="outline"
          size="sm"
          className="border-white/15 bg-white/[0.03] text-white/70 hover:bg-white/[0.06] hover:text-white"
        >
          <Link href="/strategies">{labels.back}</Link>
        </Button>
      }
    >
      <div className="space-y-6">
        {loading && (
          <LoadingRegion label={labels.loading}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
              <div className="space-y-4">
                <Skeleton className="h-7 w-1/2" />
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <Skeleton key={index} className="h-4 w-full" />
                  ))}
                  <Skeleton className="h-4 w-3/4" />
                </div>
                <Skeleton className="h-7 w-2/5" />
                <div className="space-y-3">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton key={index} className="h-4 w-full" />
                  ))}
                  <Skeleton className="h-4 w-2/3" />
                </div>
                <Skeleton className="h-7 w-1/3" />
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <Skeleton key={index} className="h-4 w-full" />
                  ))}
                </div>
              </div>
            </div>
          </LoadingRegion>
        )}
        {failed && <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/55">{labels.failed}</p>}
        {strategy && !loading && (
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">

            {strategy.content && <MarkdownContent content={strategy.content} />}
            {strategy.params && strategy.params.length > 0 && (
              <section className="mt-8 border-t border-white/10 pt-6">
                <h2 className="mb-4 text-lg font-semibold text-white/90">{labels.params}</h2>
                <dl className="space-y-3">
                  {strategy.params.map((param) => (
                    <div key={param.key} className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-b border-white/[0.06] pb-3 text-sm">
                      <dt className="text-white/65">{param.label || param.key}</dt>
                      <dd className="text-white/45">{param.default === undefined ? param.type : String(param.default)}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </article>
        )}
      </div>
    </PageLayout>
  );
}
