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


type Strategy = {
  id: number;
  title: string;
  summary?: string;
  image?: string;
};

type StrategyListResponse = {
  code: number;
  msg: string;
  data: { list: Strategy[]; total: number } | null;
};
type ValidStrategyListResponse = Omit<StrategyListResponse, "data"> & {
  data: NonNullable<StrategyListResponse["data"]>;
};

const PAGE_SIZE = 10;
const CACHE_PREFIX = "strategies:v1";

const copy = {
  zh_cn: pageDictionary.zh_cn.strategies.list,
  zh_tw: pageDictionary.zh_tw.strategies.list,
  en: pageDictionary.en.strategies.list,
};

function isStrategyListResponse(value: unknown): value is ValidStrategyListResponse {
  if (!value || typeof value !== "object") return false;
  const payload = value as StrategyListResponse;
  return payload.code === 200 && payload.data !== null && Array.isArray(payload.data.list);
}

export function StrategiesList() {
  const { language } = useSiteLanguage();
  const labels = copy[language];
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);


  useEffect(() => {
    const controller = new AbortController();
    const cacheKey = `${CACHE_PREFIX}:${language}:${PAGE_SIZE}`;
    let hasCache = false;

    async function load() {
      setFailed(false);

      const cached = readPageCache(cacheKey, isStrategyListResponse);
      if (cached) {
        hasCache = true;
        setStrategies(cached.payload.data.list);
        setLoading(false);
        if (isPageCacheFresh(cached, PAGE_CACHE_TTL_MS.strategies)) return;
      } else {
        setStrategies([]);
        setLoading(true);
      }

      try {
        const response = await fetch(apiUrl(`/api/market/strategies?page=1&size=${PAGE_SIZE}`), {
          signal: controller.signal,
          cache: "no-store",
          headers: { "X-Lang": language },
        });
        const payload = (await response.json()) as StrategyListResponse;
        if (!response.ok || !isStrategyListResponse(payload)) {
          throw new Error(payload.msg);
        }
        if (controller.signal.aborted) return;
        setStrategies(payload.data.list);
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


  if (loading) {
    return (
      <LoadingRegion label={labels.loading}>
        <div className="mx-auto max-w-6xl space-y-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex min-h-36 items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
            >
              <div className="min-w-0 flex-1">
                <Skeleton className="h-14 w-2/3" />
                <div className="mt-2 space-y-2">
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-4/5" />
                </div>
              </div>
              <Skeleton className="h-28 w-32 shrink-0 rounded-xl sm:h-32 sm:w-44" />
            </div>
          ))}
        </div>
      </LoadingRegion>
    );
  }
  if (failed) return <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/55">{labels.failed}</p>;
  if (strategies.length === 0) return <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/45">{labels.empty}</p>;

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {strategies.map((strategy) => (
        <Link
          key={strategy.id}
          href={`/strategies/detail?id=${strategy.id}`}
          className="flex min-h-36 items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/20 hover:bg-white/[0.05] sm:p-5"
        >
          <div className="min-w-0 flex-1">
            <h2 className="line-clamp-2 min-h-[56px] text-lg font-semibold text-white/90">{strategy.title}</h2>
            <p className="mt-2 line-clamp-2 min-h-[48px] text-sm leading-6 text-white/60">{strategy.summary}</p>
          </div>
          {strategy.image && /^https?:\/\//i.test(strategy.image) && (
            <img src={strategy.image} alt="" className="h-28 w-32 shrink-0 rounded-xl object-cover sm:h-32 sm:w-44" />
          )}
        </Link>
      ))}
    </div>
  );
}
