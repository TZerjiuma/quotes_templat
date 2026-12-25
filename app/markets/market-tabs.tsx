"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  marketDictionary,
  type MarketLanguage,
  type MarketTabsApiResponse,
} from "@/lib/i18n/market";
import { pageDictionary } from "@/lib/i18n/pages";
import { withBasePath } from "@/lib/base-path";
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
        const response = await fetch(withBasePath("/api/market/tabs"), {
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
                withBasePath(`/api/market/quotes/${encodeURIComponent(category.code.toLowerCase())}?page=1&size=1`),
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
        <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/45">
          {copy.loading}
        </p>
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
              <p className="mt-4 text-sm leading-6 text-white/55">
                {category.description || category.code}
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
