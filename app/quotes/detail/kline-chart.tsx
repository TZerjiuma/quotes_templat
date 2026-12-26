"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useSiteLanguage } from "@/components/section-pages/language-provider";
import { marketDictionary } from "@/lib/i18n/market";
import { pageDictionary } from "@/lib/i18n/pages";
import { apiUrl } from "@/lib/api-url";
import { readPageCache, writePageCache } from "@/lib/page-cache";

type Bar = { t: number; o: number; h: number; l: number; c: number };
type KlinePayload = {
  code?: number;
  data?: { list?: Bar[]; bar?: Bar };
  msg?: string;
};
const intervals = ["1", "5", "15", "30", "60", "d"] as const;
// 默认显示根数（所有周期统一）：旧版固定 120 根，蜡烛挤成一片；现在桌面默认 60 根，
// 容器更窄时按可用像素自动减少（每根至少占 BAR_MIN_PX 像素），最少保底 40 根（不再降到三十几根）。
const DEFAULT_VISIBLE_BARS = 60;
const MIN_VISIBLE_BARS = 40;
const BAR_MIN_PX = 7;
const PLOT_HORIZONTAL_INSET = 100; // 绘图区左右留白：left 12 + right 88

function mergeBar(bars: Bar[], bar: Bar) {
  const index = bars.findIndex((item) => item.t === bar.t);
  if (index < 0) return [...bars, bar].sort((a, b) => a.t - b.t);
  return bars.map((item, currentIndex) =>
    currentIndex === index ? bar : item,
  );
}

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 8 }).format(
    value,
  );
}

export type KlineQuoteParams = {
  logo?: string | null;
  typeName?: string | null;
  diff?: string | null;
  rate?: string | null;
  isDeal?: boolean;
  isRise?: number | null;
};

export function KlineBackButton() {
  const router = useRouter();
  const { language } = useSiteLanguage();
  const labels = pageDictionary[language].quoteDetail.kline;
  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }
    router.push("/quotes");
  };
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleBack}
      className="border-white/15 bg-white/[0.03] text-white/70 hover:bg-white/[0.06] hover:text-white"
    >
      {labels.back}
    </Button>
  );
}

function isBarsCache(value: unknown): value is Bar[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof (item as Bar).t === "number" &&
        typeof (item as Bar).c === "number",
    )
  );
}

export function KlineChart({ code, quote }: { code: string; quote?: KlineQuoteParams }) {
  const { language } = useSiteLanguage();
  const labels = pageDictionary[language].quoteDetail.kline;
  const fields = pageDictionary[language].quoteDetail.fields;
  const marketCopy = marketDictionary[language];
  const [interval, setInterval] = useState<(typeof intervals)[number]>("5");
  const [bars, setBars] = useState<Bar[]>([]);
  const [lastPrice, setLastPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState(false);
  const chartAreaRef = useRef<HTMLDivElement>(null);
  const [chartSize, setChartSize] = useState({ width: 1000, height: 440 });

  useEffect(() => {
    const element = chartAreaRef.current;
    if (!element) return;
    const updateSize = () => {
      const width = Math.max(320, Math.round(element.clientWidth));
      const height = Math.max(200, Math.round(element.clientHeight));
      setChartSize((current) =>
        current.width === width && current.height === height ? current : { width, height },
      );
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let disposed = false;
    const cacheKey = `kline:v1:${code}:${interval}`;
    const cached = readPageCache(cacheKey, isBarsCache);
    setError(false);
    setConnected(false);
    setLastPrice(null);
    if (cached && cached.payload.length > 0) {
      setBars(cached.payload);
      setLoading(false);
    } else {
      setBars([]);
      setLoading(true);
    }

    async function loadHistory() {
      try {
        const params = new URLSearchParams({ code, interval, num: "100" });
        const [historyResponse, latestResponse] = await Promise.all([
          fetch(apiUrl(`/api/market/kline?${params}`), { cache: "no-store" }),
          fetch(
            apiUrl(`/api/market/latest?code=${encodeURIComponent(code)}&interval=${interval}`),
            { cache: "no-store" },
          ),
        ]);
        const history = (await historyResponse.json()) as KlinePayload;
        if (
          !historyResponse.ok ||
          history.code !== 200 ||
          !Array.isArray(history.data?.list)
        ) {
          throw new Error(history.msg || "K-line history unavailable");
        }
        if (disposed) return;
        setBars(history.data.list);
        writePageCache(cacheKey, history.data.list);
        setLoading(false);

        if (latestResponse.ok) {
          const latest = (await latestResponse.json()) as KlinePayload;
          const bar = latest.data?.bar;
          if (!disposed && latest.code === 200 && bar) {
            setLastPrice(bar.c);
            setBars((current) => mergeBar(current, bar));
          }
        }

        const streamParams = new URLSearchParams({
          code,
          interval,
          num: "100",
          push: "2",
        });
        const stream = new EventSource(apiUrl(`/api/market/sse/kline?${streamParams}`));
        stream.onopen = () => {
          if (!disposed) setConnected(true);
        };
        stream.onerror = () => {
          if (!disposed) setConnected(false);
        };
        stream.addEventListener("snapshot", (event) => {
          try {
            const payload = JSON.parse(
              (event as MessageEvent<string>).data,
            ) as { list?: Bar[] };
            if (!disposed && Array.isArray(payload.list)) {
              setBars(payload.list);
              writePageCache(cacheKey, payload.list);
            }
          } catch {
            setError(true);
          }
        });
        stream.addEventListener("update", (event) => {
          try {
            const payload = JSON.parse(
              (event as MessageEvent<string>).data,
            ) as { bar?: Bar };
            if (payload.bar && !disposed) {
              setBars((current) => mergeBar(current, payload.bar!));
              setLastPrice(payload.bar.c);
            }
          } catch {
            setError(true);
          }
        });
        return () => stream.close();
      } catch {
        if (!disposed) {
          if (!cached) setError(true);
          setLoading(false);
        }
      }
    }

    let closeStream: (() => void) | undefined;
    void loadHistory().then((cleanup) => {
      closeStream = cleanup;
    });
    return () => {
      disposed = true;
      closeStream?.();
    };
  }, [code, interval]);

  const visibleBars = useMemo(() => {
    const plotWidth = Math.max(0, chartSize.width - PLOT_HORIZONTAL_INSET);
    const fit = Math.floor(plotWidth / BAR_MIN_PX);
    const count = Math.max(
      MIN_VISIBLE_BARS,
      Math.min(DEFAULT_VISIBLE_BARS, fit || DEFAULT_VISIBLE_BARS),
    );
    return bars.slice(-count);
  }, [bars, chartSize.width]);
  const change =
    visibleBars.length > 1
      ? visibleBars[visibleBars.length - 1].c -
        visibleBars[visibleBars.length - 2].c
      : 0;
  const changePercent =
    visibleBars.length > 1 && visibleBars[visibleBars.length - 2].c !== 0
      ? (change / visibleBars[visibleBars.length - 2].c) * 100
      : 0;

  const chart = useMemo(() => {
    const width = chartSize.width;
    const height = chartSize.height;
    const left = 12;
    const right = 88;
    const top = 20;
    const bottom = 34;
    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;
    if (!visibleBars.length)
      return {
        width,
        height,
        left,
        right,
        top,
        bottom,
        candles: [],
        ticks: [],
        step: 0,
      };
    const min = Math.min(...visibleBars.map((bar) => bar.l));
    const max = Math.max(...visibleBars.map((bar) => bar.h));
    const padding = (max - min || Math.abs(max) * 0.001 || 1) * 0.08;
    const low = min - padding;
    const high = max + padding;
    const y = (value: number) =>
      top + ((high - value) / (high - low)) * plotHeight;
    const step = plotWidth / visibleBars.length;
    const candles = visibleBars.map((bar, index) => {
      const x = left + index * step + step / 2;
      const openY = y(bar.o);
      const closeY = y(bar.c);
      return {
        x,
        highY: y(bar.h),
        lowY: y(bar.l),
        bodyY: Math.min(openY, closeY),
        bodyHeight: Math.max(1.5, Math.abs(closeY - openY)),
        rising: bar.c >= bar.o,
        bar,
      };
    });
    const ticks = Array.from({ length: 5 }, (_, index) => {
      const value = high - ((high - low) * index) / 4;
      return { y: y(value), value };
    });
    return { width, height, left, right, top, bottom, candles, ticks, step };
  }, [visibleBars, chartSize]);

  const quoteDiff = quote?.diff !== null && quote?.diff !== undefined && quote.diff !== "" ? Number(quote.diff) : Number.NaN;
  const quoteRate = quote?.rate !== null && quote?.rate !== undefined && quote.rate !== "" ? Number(quote.rate) : Number.NaN;
  const hasQuoteMovement = Number.isFinite(quoteDiff) || Number.isFinite(quoteRate);
  const displayChange = Number.isFinite(quoteDiff) ? quoteDiff : change;
  const displayChangePercent = Number.isFinite(quoteRate) ? quoteRate * 100 : changePercent;
  const closed = quote?.isDeal === true;
  const movement = closed
    ? 0
    : hasQuoteMovement
      ? Math.sign(Number.isFinite(quoteRate) ? quoteRate : quoteDiff)
      : Math.sign(change);
  const toneClass = movement > 0 ? "text-emerald-300" : movement < 0 ? "text-rose-300" : "text-white/55";
  const statusLabel = closed
    ? marketCopy.marketClosed
    : movement > 0
      ? marketCopy.marketRising
      : movement < 0
        ? marketCopy.marketFalling
        : "—";

  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1118]">
      <div className="border-b border-white/10 px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2">
            {quote?.logo && (
              <img src={quote.logo} alt="" className="h-8 w-8 shrink-0 rounded-full bg-white/5 object-contain" />
            )}
            {quote?.typeName && (
              <span className="truncate rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-white/50">
                {quote.typeName}
              </span>
            )}
          </div>
          <p className="shrink-0 text-2xl font-semibold tabular-nums text-white">
            {lastPrice === null ? "—" : formatPrice(lastPrice)}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <dl className={`flex flex-wrap items-center gap-x-5 gap-y-1 text-xs ${loading ? "invisible" : ""}`}>
            <div className="flex items-center gap-1.5">
              <dt className="text-white/40">{fields.change}</dt>
              <dd className={`tabular-nums ${toneClass}`}>
                {displayChange >= 0 ? "+" : ""}
                {formatPrice(displayChange)}
              </dd>
            </div>
            <div className="flex items-center gap-1.5">
              <dt className="text-white/40">{fields.rate}</dt>
              <dd className={`tabular-nums ${toneClass}`}>
                {displayChangePercent >= 0 ? "+" : ""}
                {displayChangePercent.toFixed(3)}%
              </dd>
            </div>
            <div className="flex items-center gap-1.5">
              <dt className="text-white/40">{fields.status}</dt>
              <dd className={toneClass}>{statusLabel}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-black/20 p-1">
            {intervals.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setInterval(item)}
                className={`rounded-lg px-3 py-2 text-xs transition ${interval === item ? "bg-white text-black" : "text-white/55 hover:bg-white/[0.07] hover:text-white"}`}
              >
                {labels.intervals[item]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-white/45 sm:px-6">
        <span>OHLC · UTC</span>
        <span className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${connected ? "bg-emerald-400" : "bg-amber-400"}`}
          />
          {connected ? labels.connected : labels.connecting}
        </span>
      </div>

      <div className="h-[320px] overflow-hidden px-2 pb-3 sm:h-[440px] sm:px-4">
        <div ref={chartAreaRef} className="relative h-full w-full">
        {loading ? (
          <div className="flex h-full items-center justify-center text-sm text-white/45">
            {labels.loading}
          </div>
        ) : visibleBars.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-white/45">
            {labels.empty}
          </div>
        ) : (
          <svg
            viewBox={`0 0 ${chart.width} ${chart.height}`}
            className="block h-full w-full"
            role="img"
            aria-label={labels.ariaLabel(code)}
          >
            {chart.ticks.map((tick, index) => (
              <g key={`tick-${index}`}>
                <line
                  x1={chart.left}
                  x2={chart.width - chart.right}
                  y1={tick.y}
                  y2={tick.y}
                  stroke="rgba(255,255,255,0.08)"
                  strokeDasharray="4 6"
                />
                <text
                  x={chart.width - chart.right + 10}
                  y={tick.y + 4}
                  fill="rgba(255,255,255,0.45)"
                  fontSize="12"
                >
                  {formatPrice(tick.value)}
                </text>
              </g>
            ))}
            {chart.candles.map((candle, index) => {
              const color = candle.rising ? "#34d399" : "#fb7185";
              const candleWidth = Math.max(2, Math.min(12, chart.step * 0.62));
              return (
                <g key={`${candle.bar.t}-${index}`}>
                  <line
                    x1={candle.x}
                    x2={candle.x}
                    y1={candle.highY}
                    y2={candle.lowY}
                    stroke={color}
                    strokeWidth="1.4"
                  />
                  <rect
                    x={candle.x - candleWidth / 2}
                    y={candle.bodyY}
                    width={candleWidth}
                    height={candle.bodyHeight}
                    fill={color}
                    rx="0.8"
                  />
                </g>
              );
            })}
            {visibleBars.length > 0 &&
              [
                0,
                Math.floor((visibleBars.length - 1) / 2),
                visibleBars.length - 1,
              ].map((index) => {
                const bar = visibleBars[index];
                const x = chart.left + (index + 0.5) * chart.step;
                return (
                  <text
                    key={`time-${bar.t}`}
                    x={x}
                    y={chart.height - 8}
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.4)"
                    fontSize="11"
                  >
                    {new Date(bar.t * 1000).toLocaleString("zh-CN", {
                      month: "2-digit",
                      day: "2-digit",
                      hour: "2-digit",
                      minute: "2-digit",
                      timeZone: "UTC",
                    })}
                  </text>
                );
              })}
          </svg>
        )}
        {error && !loading && (
          <p className="absolute inset-x-0 bottom-0 px-4 pb-3 text-xs text-amber-300">
            {labels.streamError}
          </p>
        )}
        </div>
      </div>
    </section>
  );
}
