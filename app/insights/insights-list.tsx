"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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

type NewsItem = {
  id: number;
  topic: string;
  title: string;
  summary?: string;
  source?: string;
  image?: string;
  published_at?: string;
  created_at?: number | string;
};
type NewsResponse = {
  code: number;
  msg: string;
  data: { list: NewsItem[]; total: number; page: number; size: number; lang: string } | null;
};
type ValidNewsResponse = Omit<NewsResponse, "data"> & { data: NonNullable<NewsResponse["data"]> };

const PAGE_SIZE = 20;
const CACHE_PREFIX = "news:v1";

const copy = {
  zh_cn: pageDictionary.zh_cn.insights.list,
  zh_tw: pageDictionary.zh_tw.insights.list,
  en: pageDictionary.en.insights.list,
};

function insightDetailHref(item: NewsItem) {
  const params = new URLSearchParams();
  params.set("id", String(item.id));
  if (item.title) params.set("title", item.title);
  if (item.summary) params.set("summary", item.summary);
  if (item.source) params.set("source", item.source);
  if (item.published_at) params.set("published_at", item.published_at);
  if (item.image) params.set("image", item.image);
  return `/insights/detail?${params.toString()}`;
}

function isNewsResponse(value: unknown): value is ValidNewsResponse {
  if (!value || typeof value !== "object") return false;
  const payload = value as NewsResponse;
  return payload.code === 200 && payload.data !== null && Array.isArray(payload.data.list);
}

async function fetchNews(language: string, page: number, signal?: AbortSignal) {
  const query = new URLSearchParams({ page: String(page), size: String(PAGE_SIZE) });
  const response = await fetch(apiUrl(`/api/market/news?${query}`), {
    signal,
    cache: "no-store",
    headers: { "X-Lang": language },
  });
  const payload = (await response.json()) as NewsResponse;
  if (!response.ok || !isNewsResponse(payload)) throw new Error(payload.msg);
  return payload;
}

export function InsightsList() {
  const { language } = useSiteLanguage();
  const labels = copy[language];

  const [items, setItems] = useState<NewsItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const cacheKey = `${CACHE_PREFIX}:${language}:${PAGE_SIZE}`;
    let hasCache = false;

    async function load() {
      setFailed(false);

      const cached = readPageCache(cacheKey, isNewsResponse);
      if (cached) {
        hasCache = true;
        const cachedList = cached.payload.data.list;
        setItems(cachedList);
        setTotal(cached.payload.data.total);
        setPage(Math.max(1, Math.ceil(cachedList.length / PAGE_SIZE)));
        setLoading(false);
        if (isPageCacheFresh(cached, PAGE_CACHE_TTL_MS.news)) return;
      } else {
        setItems([]);
        setPage(1);
        setLoading(true);
      }

      try {
        const payload = await fetchNews(language, 1, controller.signal);
        if (controller.signal.aborted) return;
        setItems(payload.data.list);
        setTotal(payload.data.total);
        setPage(1);
        setFailed(false);
        writePageCache(cacheKey, payload);
      } catch {
        if (!controller.signal.aborted && !hasCache) setFailed(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [language]);

  async function loadMore() {
    const nextPage = page + 1;
    setLoadingMore(true);
    try {
      const payload = await fetchNews(language, nextPage);
      const combined = [...items, ...payload.data.list];
      setItems(combined);
      setTotal(payload.data.total);
      setPage(nextPage);
      writePageCache(`${CACHE_PREFIX}:${language}:${PAGE_SIZE}`, {
        ...payload,
        data: { ...payload.data, list: combined },
      });
    } catch {
      setFailed(true);
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <section>

      {loading && (
        <LoadingRegion label={labels.loading}>
          <>
            <div className="mx-auto max-w-6xl space-y-5">
              {Array.from({ length: PAGE_SIZE }).map((_, index) => (
                <div
                  key={index}
                  className="flex min-h-32 items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
                >
                  <div className="min-w-0 flex-1">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="mt-2 h-14 w-3/4" />
                    <div className="mt-2 h-12 space-y-2 overflow-hidden">
                      <Skeleton className="h-5 w-full" />
                      <Skeleton className="h-5 w-4/5" />
                    </div>
                  </div>
                  <Skeleton className="h-24 w-32 shrink-0 rounded-xl sm:h-28 sm:w-44" />
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-center">
              <Skeleton className="h-[38px] w-28 rounded-lg" />
            </div>
          </>
        </LoadingRegion>
      )}
      {!loading && failed && items.length === 0 && <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/55">{labels.failed}</p>}
      {!loading && !failed && items.length === 0 && <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/45">{labels.empty}</p>}

      {items.length > 0 && (
        <div className="mx-auto max-w-6xl space-y-5">
          {items.map((item) => (
            <Link
              key={item.id}
              href={insightDetailHref(item)}
              className="flex min-h-32 items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/20 hover:bg-white/[0.05] sm:p-5"
            >
              <div className="min-w-0 flex-1">
                <p className="min-h-[16px] truncate text-xs text-white/45">{item.source}{item.source && item.published_at ? " · " : ""}{item.published_at}</p>
                <h2 className="mt-2 line-clamp-2 min-h-[56px] text-lg font-semibold text-white/90">{item.title}</h2>
                <p className="mt-2 line-clamp-2 min-h-[48px] text-sm leading-6 text-white/60">{item.summary}</p>
              </div>
              {item.image && /^https?:\/\//i.test(item.image) && <img src={item.image} alt="" className="h-24 w-32 shrink-0 rounded-xl object-cover sm:h-28 sm:w-44" />}
            </Link>
          ))}
        </div>
      )}

      {failed && items.length > 0 && <p className="mt-4 text-sm text-white/55">{labels.failed}</p>}
      {items.length < total && !loading && (
        <div className="mt-6 flex justify-center">
          <button type="button" disabled={loadingMore} onClick={() => void loadMore()} className="rounded-lg border border-white/15 px-4 py-2 text-sm text-white/70 transition hover:bg-white/[0.06] disabled:opacity-50">
            {loadingMore ? labels.loading : labels.more}
          </button>
        </div>
      )}
    </section>
  );
}
