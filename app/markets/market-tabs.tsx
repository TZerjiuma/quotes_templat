"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  marketDictionary,
  type MarketLanguage,
  type MarketTabsApiResponse,
} from "@/lib/i18n/market";
import { pageDictionary } from "@/lib/i18n/pages";
import { apiUrl } from "@/lib/api-url";
import { LoadingRegion, Skeleton } from "@/components/ui/skeleton";
import {
  PAGE_CACHE_TTL_MS,
  isPageCacheFresh,
  readPageCache,
  writePageCache,
} from "@/lib/page-cache";

const CACHE_VERSION = "v4";

type ValidTabsResponse = Omit<MarketTabsApiResponse, "data"> & {
  data: NonNullable<MarketTabsApiResponse["data"]>;
};

function isTabsResponse(value: unknown): value is ValidTabsResponse {
  const response = value as MarketTabsApiResponse | null;
  return Boolean(
    response?.code === 200 &&
    response.data &&
    Array.isArray(response.data.list),
  );
}

function MarketCategoryArtwork({
  icon,
  name,
}: {
  icon?: string;
  name: string;
}) {
  return (
    <div className="mb-5 flex h-48 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.03]">
      {icon && (
        <img src={icon} alt={name} className="h-full w-full object-contain" />
      )}
    </div>
  );
}

export function MarketTabs({ lang }: { lang: MarketLanguage }) {
  const [result, setResult] = useState<MarketTabsApiResponse | null>(null);
  const [error, setError] = useState(false);
  const copy = marketDictionary[lang];
  // 描述区固定为 N 行高（en 最长 9 行，中文最长 5 行），骨架与真实卡片同高，加载前后不跳动
  const descriptionLines = lang === "en" ? 9 : 5;
  const categories = useMemo(
    () => [...(result?.data?.list ?? [])].sort((a, b) => a.sort - b.sort),
    [result?.data?.list],
  );

  useEffect(() => {
    const controller = new AbortController();
    const cacheKey = `market-tabs:${CACHE_VERSION}:${lang}`;

    async function loadCategories() {
      const cached = readPageCache(cacheKey, isTabsResponse);
      const cachedPayload = cached && cached.payload.data.lang === lang ? cached.payload : null;

      if (cachedPayload) {
        setResult(cachedPayload);
        setError(false);
        if (cached && isPageCacheFresh(cached, PAGE_CACHE_TTL_MS.quotes)) return;
      } else {
        setResult(null);
        setError(false);
      }

      try {
        const response = await fetch(apiUrl("/api/market/tabs"), {
          signal: controller.signal,
          cache: "no-store",
          headers: { "X-Lang": lang },
        });
        const payload = (await response.json()) as MarketTabsApiResponse;
        if (!response.ok || !isTabsResponse(payload))
          throw new Error(payload.msg);

        const enrichedList = await Promise.all(
          payload.data.list.map(async (category) => {
            if (category.icon) return category;
            try {
              const quotesResponse = await fetch(
                apiUrl(`/api/market/quotes/${encodeURIComponent(category.code.toLowerCase())}?page=1&size=1`),
                {
                  signal: controller.signal,
                  cache: "no-store",
                  headers: { "X-Lang": lang },
                },
              );
              const quotesPayload = (await quotesResponse.json()) as {
                code?: number;
                data?: { list?: { logo?: string | null }[] | null } | null;
              };
              const logo = quotesPayload.data?.list?.[0]?.logo;
              return quotesResponse.ok && quotesPayload.code === 200 && logo
                ? { ...category, icon: logo }
                : category;
            } catch {
              return category;
            }
          }),
        );
        const enrichedPayload: MarketTabsApiResponse = {
          ...payload,
          data: { ...payload.data, list: enrichedList },
        };
        if (controller.signal.aborted) return;
        setResult(enrichedPayload);
        setError(false);
        writePageCache(cacheKey, enrichedPayload);
      } catch {
        if (!controller.signal.aborted && !cachedPayload) setError(true);
      }
    }

    void loadCategories();
    return () => controller.abort();
  }, [lang]);

  return (
    <section className="mb-8" aria-labelledby="market-categories-title">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <h2 id="market-categories-title" className="text-2xl font-semibold">
          {copy.tabsTitle}
        </h2>
      </div>

      {error && (
        <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/55">
          {copy.requestError}
        </p>
      )}
      {!error && !result && (
        <LoadingRegion label={copy.loading}>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 9 }).map((_, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
              >
                <div className="mb-5 flex h-48 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.03]">
                  <Skeleton className="h-20 w-20 rounded-full" />
                </div>
                <div className="flex items-start justify-between gap-3">
                  <Skeleton className="h-7 w-1/3" />
                  <Skeleton className="h-6 w-16 rounded-full" />
                </div>
                <div
                  className="mt-4 flex flex-col gap-2 overflow-hidden"
                  style={{ height: descriptionLines * 24 }}
                >
                  {Array.from({ length: descriptionLines }).map((__, lineIndex) => (
                    <Skeleton
                      key={lineIndex}
                      className={`h-5 ${lineIndex === descriptionLines - 1 ? "w-3/5" : "w-full"}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </LoadingRegion>
      )}
      {result && categories.length === 0 && (
        <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/45">
          {copy.empty}
        </p>
      )}

      {categories.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/quotes?cat=${encodeURIComponent(category.code)}`}
              className="block rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/25 hover:bg-white/[0.05] sm:p-5"
            >
              <MarketCategoryArtwork
                icon={category.icon}
                name={category.name}
              />
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold">{category.name}</h3>
                {category.is_recommend === 1 && (
                  <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/55">
                    {pageDictionary[lang].quotes.recommended}
                  </span>
                )}
              </div>
              <p
                className="mt-4 text-sm leading-6 text-white/55"
                style={{
                  display: "-webkit-box",
                  WebkitBoxOrient: "vertical",
                  WebkitLineClamp: descriptionLines,
                  overflow: "hidden",
                  minHeight: descriptionLines * 24,
                }}
              >
                {category.description || category.code}
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
