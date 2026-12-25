"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowDown, ArrowUp } from "lucide-react";
import {
  localizeMarketCategory,
  marketDictionary,
  type MarketLanguage,
  type MarketOverviewApiResponse,
  type MarketOverviewCategory,
  type MarketQuote,
  type MarketQuotesApiResponse,
} from "@/lib/i18n/market";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { pageDictionary } from "@/lib/i18n/pages";
import { LoadingRegion, Skeleton } from "@/components/ui/skeleton";
import { apiUrl } from "@/lib/api-url";
import {
  isPageCacheFresh,
  PAGE_CACHE_TTL_MS,
  readPageCache,
  writePageCache,
} from "@/lib/page-cache";
const PAGE_SIZE = 3;
const OVERVIEW_POLL_MS = 3000;

 type ValidOverviewResponse = Omit<MarketOverviewApiResponse, "data"> & {
  data: NonNullable<MarketOverviewApiResponse["data"]>;
};
type ValidQuotesResponse = Omit<MarketQuotesApiResponse, "data"> & {
  data: NonNullable<MarketQuotesApiResponse["data"]>;
};

function isOverviewResponse(value: unknown): value is ValidOverviewResponse {
  if (!value || typeof value !== "object") return false;
  const result = value as MarketOverviewApiResponse;
  return result.code === 200 && result.data !== null && Array.isArray(result.data.list);
}

function isQuotesResponse(value: unknown): value is ValidQuotesResponse {
  if (!value || typeof value !== "object") return false;
  const result = value as MarketQuotesApiResponse;
  return result.code === 200 && result.data !== null && Array.isArray(result.data.list);
}

function toNumber(value: number | string | null | undefined) {
  if (value === null || value === undefined || value === "") return Number.NaN;
  const numeric = typeof value === "number" ? value : Number(value);
  return Number.isFinite(numeric) ? numeric : Number.NaN;
}

function formatNumber(value: number | string | null) {
  const numeric = toNumber(value);
  return Number.isNaN(numeric) ? "—" : numeric.toLocaleString(undefined, { maximumFractionDigits: 8 });
}

function formatRate(value: number | string | null) {
  const rate = toNumber(value);
  return Number.isNaN(rate) ? "—" : `${(rate * 100).toFixed(2)}%`;
}

function sortQuotesByRate(quotes: MarketQuote[]) {
  return [...quotes].sort((a, b) => {
    const rateA = toNumber(a.DiffRate);
    const rateB = toNumber(b.DiffRate);
    const safeA = Number.isNaN(rateA) ? Number.NEGATIVE_INFINITY : rateA;
    const safeB = Number.isNaN(rateB) ? Number.NEGATIVE_INFINITY : rateB;
    return safeB - safeA;
  });
}

function quoteDetailHref(quote: MarketQuote) {
  const params = new URLSearchParams();
  params.set("code", quote.code);
  params.set("name", quote.show_name || quote.type_name || quote.code);
  if (quote.logo) params.set("logo", quote.logo);
  if (quote.type_name) params.set("type", quote.type_name);
  if (quote.Diff !== null && quote.Diff !== undefined) params.set("diff", String(quote.Diff));
  if (quote.DiffRate !== null && quote.DiffRate !== undefined) params.set("rate", String(quote.DiffRate));
  params.set("is_deal", String(quote.is_deal));
  params.set("is_rise", String(quote.is_rise));
  return `/quotes/detail?${params.toString()}`;
}

export function MarketQuotes() {
  const { language } = useSiteLanguage();
  const copy = marketDictionary[language];
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get("cat")?.trim().toLowerCase() || null;
  const [categories, setCategories] = useState<MarketOverviewCategory[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [categoriesError, setCategoriesError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const cacheKey = `market-overview:v1:${language}:${PAGE_SIZE}`;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let disposed = false;

    async function fetchOverview() {
      const params = new URLSearchParams({ lang: language, size: String(PAGE_SIZE) });
      const response = await fetch(apiUrl(`/api/market/overview?${params}`), {
        signal: controller.signal,
        cache: "no-store",
        headers: { "X-Lang": language },
      });
      const payload = (await response.json()) as MarketOverviewApiResponse;
      if (!response.ok || !isOverviewResponse(payload)) throw new Error(payload.msg);
      return payload;
    }

    function scheduleRefresh() {
      timer = setTimeout(async () => {
        if (disposed) return;
        try {
          const payload = await fetchOverview();
          if (!disposed) {
            setCategories(payload.data.list);
            setCategoriesError(false);
            writePageCache(cacheKey, payload);
          }
        } catch {
          // Keep the last successful snapshot if a refresh fails.
        } finally {
          if (!disposed) scheduleRefresh();
        }
      }, OVERVIEW_POLL_MS);
    }

    async function loadOverview() {
      const cached = readPageCache(cacheKey, isOverviewResponse);
      if (cached) {
        setCategories(cached.payload.data.list);
        setLoadingCategories(false);
      } else {
        setCategories([]);
        setLoadingCategories(true);
      }

      try {
        const payload = await fetchOverview();
        if (disposed) return;
        setCategories(payload.data.list);
        setCategoriesError(false);
        writePageCache(cacheKey, payload);
      } catch {
        if (!controller.signal.aborted && !cached) setCategoriesError(true);
      } finally {
        if (!controller.signal.aborted) setLoadingCategories(false);
      }

      if (!disposed) scheduleRefresh();
    }

    setCategoriesError(false);
    void loadOverview();
    return () => {
      disposed = true;
      if (timer) clearTimeout(timer);
      controller.abort();
    };
  }, [language]);

  if (loadingCategories && categories.length === 0) {
    return <MarketQuotesSkeleton lang={language} label={copy.loading} />;
  }
  if (categoriesError && categories.length === 0) {
    return <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/55">{copy.requestError}</p>;
  }
  if (categories.length === 0) {
    return <p className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/45">{copy.empty}</p>;
  }

  const matchedCategory = requestedCategory
    ? categories.some((category) => category.code.toLowerCase() === requestedCategory)
      ? requestedCategory
      : null
    : null;

  return (
    <div className="space-y-6">
      {categories.map((category) => (
        <MarketCategoryQuotes
          key={category.id}
          category={category}
          lang={language}
          highlighted={matchedCategory === category.code.toLowerCase()}
        />
      ))}
    </div>
  );
}

/** 行情页加载占位：9 个分类区块 + 表头 + 3 行预览，尺寸与真实列表一致，数据到达不跳动 */
export function MarketQuotesSkeleton({ lang, label }: { lang: MarketLanguage; label?: string }) {
  const labels = pageDictionary[lang].quotes.table;
  const body = (
    <div className="space-y-6">
      {Array.from({ length: 9 }).map((_, sectionIndex) => (
        <section
          key={sectionIndex}
          className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-[38px] w-24 rounded-lg" />
          </div>

          <div className="md:hidden">
            {Array.from({ length: PAGE_SIZE }).map((_, rowIndex) => (
              <div
                key={rowIndex}
                className="flex h-12 items-center justify-between gap-2 border-t border-white/[0.07] px-4"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Skeleton className="h-6 w-6 shrink-0 rounded-full" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-3 w-12" />
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-white/[0.025] text-xs text-white/40">
                <tr>
                  <th className="px-5 py-3 font-medium sm:px-6">{labels.instrument}</th>
                  <th className="px-5 py-3 font-medium">{labels.price}</th>
                  <th className="px-5 py-3 font-medium">{labels.change}</th>
                  <th className="px-5 py-3 font-medium">{labels.rate}</th>
                  <th className="px-5 py-3 font-medium">{labels.status}</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: PAGE_SIZE }).map((_, rowIndex) => (
                  <tr key={rowIndex} className="border-t border-white/[0.07]">
                    <td className="px-5 py-3 sm:px-6">
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-8 w-8 shrink-0 rounded-full" />
                        <Skeleton className="h-5 w-28" />
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <Skeleton className="h-5 w-20" />
                    </td>
                    <td className="px-5 py-3">
                      <Skeleton className="h-5 w-16" />
                    </td>
                    <td className="px-5 py-3">
                      <Skeleton className="h-5 w-14" />
                    </td>
                    <td className="px-5 py-3">
                      <Skeleton className="h-6 w-6 rounded" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );

  if (!label) return body;
  return <LoadingRegion label={label}>{body}</LoadingRegion>;
}

function MarketCategoryQuotes({
  category,
  lang,
  highlighted = false,
}: {
  category: MarketOverviewCategory;
  lang: MarketLanguage;
  highlighted?: boolean;
}) {
  const copy = marketDictionary[lang];
  const labels = pageDictionary[lang].quotes.table;
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const scrolledRef = useRef(false);
  const [expanded, setExpanded] = useState<MarketQuote[] | null>(null);
  const [loadingAll, setLoadingAll] = useState(false);
  const [expandedError, setExpandedError] = useState(false);
  const marketCode = category.code.toLowerCase();
  const categoryLabel = localizeMarketCategory(category.name, lang);
  const total = category.total;

  const previewQuotes = useMemo(() => sortQuotesByRate(category.list), [category.list]);
  const quotes = expanded ?? previewQuotes;
  const showAll = expanded !== null;

  useEffect(() => {
    setExpanded(null);
    setExpandedError(false);
  }, [lang, marketCode]);

  useEffect(() => {
    if (!highlighted || scrolledRef.current) return;
    scrolledRef.current = true;
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [highlighted]);

  const allQuotesCacheKey = `quotes-all:v1:${lang}:${marketCode}`;

  async function requestAllQuotes(signal?: AbortSignal) {
    const params = new URLSearchParams({ page: "1", size: String(Math.max(total, PAGE_SIZE)) });
    const response = await fetch(apiUrl(`/api/market/quotes/${encodeURIComponent(marketCode)}?${params}`), {
      signal,
      cache: "no-store",
      headers: { "X-Lang": lang },
    });
    const payload = (await response.json()) as MarketQuotesApiResponse;
    if (!response.ok || !isQuotesResponse(payload)) throw new Error(payload.msg);
    return payload;
  }

  useEffect(() => {
    if (!showAll) return;
    let disposed = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const controller = new AbortController();

    async function refreshExpanded() {
      try {
        const payload = await requestAllQuotes(controller.signal);
        if (!disposed) {
          setExpanded(sortQuotesByRate(payload.data.list));
          setExpandedError(false);
          writePageCache(allQuotesCacheKey, payload);
        }
      } catch {
        // Keep the last successful list if a refresh fails.
      } finally {
        if (!disposed) timer = setTimeout(refreshExpanded, OVERVIEW_POLL_MS);
      }
    }

    timer = setTimeout(refreshExpanded, OVERVIEW_POLL_MS);
    return () => {
      disposed = true;
      if (timer) clearTimeout(timer);
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showAll, lang, marketCode, total]);

  function quoteMovement(quote: MarketQuote) {
    if (quote.is_deal === 1) return 0;
    const rate = toNumber(quote.DiffRate);
    const diff = toNumber(quote.Diff);
    const movement = Number.isNaN(rate) ? (Number.isNaN(diff) ? 0 : diff) : rate;
    if (movement === 0) return 0;
    return movement > 0 ? 1 : -1;
  }

  function quoteTone(quote: MarketQuote) {
    const movement = quoteMovement(quote);
    return movement > 0 ? "text-emerald-400" : movement < 0 ? "text-rose-400" : "text-white/55";
  }

  async function toggleAllQuotes() {
    if (showAll) {
      setExpanded(null);
      setExpandedError(false);
      return;
    }

    const cached = readPageCache(allQuotesCacheKey, isQuotesResponse);
    if (cached) {
      setExpanded(sortQuotesByRate(cached.payload.data.list));
      setExpandedError(false);
      if (isPageCacheFresh(cached, PAGE_CACHE_TTL_MS.quotes)) return;
    }

    setLoadingAll(true);
    try {
      const payload = await requestAllQuotes();
      setExpanded(sortQuotesByRate(payload.data.list));
      setExpandedError(false);
      writePageCache(allQuotesCacheKey, payload);
    } catch {
      if (!cached) setExpandedError(true);
    } finally {
      setLoadingAll(false);
    }
  }

  return (
    <section
      ref={sectionRef}
      className={`scroll-mt-24 overflow-hidden rounded-2xl border bg-white/[0.025] ${highlighted ? "border-cyan-300/35" : "border-white/10"}`}
      aria-label={categoryLabel}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
        <h2 className="min-w-0 truncate text-lg font-semibold">{categoryLabel}</h2>
        {quotes.length > 0 && total > PAGE_SIZE && (
          <button
            type="button"
            disabled={loadingAll}
            onClick={() => void toggleAllQuotes()}
            className="shrink-0 rounded-lg border border-white/15 px-4 py-2 text-sm text-white/70 transition hover:bg-white/[0.06] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loadingAll ? copy.quotesLoading : showAll ? labels.collapse : labels.more}
          </button>
        )}
      </div>
      {expandedError && quotes.length === 0 && <p className="px-5 py-4 text-sm text-white/55 sm:px-6">{copy.quotesError}</p>}
      {quotes.length === 0 && <p className="px-5 py-4 text-sm text-white/45 sm:px-6">{copy.noQuotes}</p>}

      {quotes.length > 0 && (
        <>
        <div className="md:hidden">
          {(showAll ? quotes : quotes.slice(0, PAGE_SIZE)).map((quote) => (
            <Link key={`mobile-${quote.id}`} href={quoteDetailHref(quote)} className="flex h-12 items-center justify-between gap-2 border-t border-white/[0.07] px-4 transition hover:bg-white/[0.04]">
              <div className="flex min-w-0 items-center gap-2">
                {quote.logo && <img src={quote.logo} alt="" className="h-6 w-6 shrink-0 rounded-full object-contain" />}
                <span className="truncate text-sm font-semibold text-white/90">{quote.show_name || quote.type_name || quote.code}</span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className={`text-sm font-semibold tabular-nums ${quoteTone(quote)}`}>{formatNumber(quote.Price)}</span>
                <span className={`text-xs tabular-nums ${quoteTone(quote)}`}>{formatRate(quote.DiffRate)}</span>
                {quoteMovement(quote) > 0 ? (
                  <ArrowUp className="h-5 w-5 text-emerald-400" strokeWidth={3} aria-label={copy.marketRising} />
                ) : quoteMovement(quote) < 0 ? (
                  <ArrowDown className="h-5 w-5 text-rose-400" strokeWidth={3} aria-label={copy.marketFalling} />
                ) : null}
              </div>
            </Link>
          ))}
        </div>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-white/[0.025] text-xs text-white/40">
              <tr>
                <th className="px-5 py-3 font-medium sm:px-6">{labels.instrument}</th>
                <th className="px-5 py-3 font-medium">{labels.price}</th>
                <th className="px-5 py-3 font-medium">{labels.change}</th>
                <th className="px-5 py-3 font-medium">{labels.rate}</th>
                <th className="px-5 py-3 font-medium">{labels.status}</th>
              </tr>
            </thead>
            <tbody>
              {(showAll ? quotes : quotes.slice(0, PAGE_SIZE)).map((quote) => (
                <tr
                  key={quote.id}
                  onClick={() => router.push(quoteDetailHref(quote))}
                  className="cursor-pointer border-t border-white/[0.07] transition hover:bg-white/[0.04]"
                >
                  <td className="px-5 py-3 sm:px-6">
                    <div className="flex items-center gap-3">
                      {quote.logo ? (
                        <img src={quote.logo} alt="" className="h-8 w-8 shrink-0 rounded-full bg-white/5 object-contain" />
                      ) : (
                        <span className="h-8 w-8 shrink-0 rounded-full border border-white/10 bg-white/[0.03]" aria-hidden="true" />
                      )}
                      <span className="min-w-0">
                        <Link
                          href={quoteDetailHref(quote)}
                          onClick={(event) => event.stopPropagation()}
                          className="block truncate text-base font-semibold text-white/90 transition hover:text-cyan-200"
                        >
                          {quote.show_name || quote.type_name || quote.code}
                        </Link>
                      </span>
                    </div>
                  </td>
                  <td className={`px-5 py-3 text-base font-semibold tabular-nums ${quoteTone(quote)}`}>{formatNumber(quote.Price)}</td>
                  <td className={`px-5 py-3 text-base font-semibold tabular-nums ${quoteTone(quote)}`}>{formatNumber(quote.Diff)}</td>
                  <td className={`px-5 py-3 text-base font-semibold tabular-nums ${quoteTone(quote)}`}>{formatRate(quote.DiffRate)}</td>
                  <td className="px-5 py-3">
                    {quoteMovement(quote) > 0 ? (
                      <ArrowUp className="h-6 w-6 text-emerald-400" strokeWidth={3} aria-label={copy.marketRising} />
                    ) : quoteMovement(quote) < 0 ? (
                      <ArrowDown className="h-4 w-4 text-rose-400" aria-label={copy.marketFalling} />
                    ) : (
                      <span className="text-xs text-white/45">{copy.marketClosed}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      )}
      {showAll && (
        <div className="flex justify-center border-t border-white/10 px-5 py-2.5 sm:px-6">
          <button
            type="button"
            onClick={() => setExpanded(null)}
            className="text-sm text-white/55 transition hover:text-white"
          >
            {labels.collapse}
          </button>
        </div>
      )}
    </section>
  );
}
