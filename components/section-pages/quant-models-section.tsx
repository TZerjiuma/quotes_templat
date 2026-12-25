"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type TouchEvent } from "react";
import { pageDictionary } from "@/lib/i18n/pages";
import { useSiteLanguage } from "./language-provider";

// ==================== 首页「量化模型」板块（位于特别鸣谢上方） ====================
// 横向轮播：一次展示一张模型卡片（标题 + 说明 + 因子公式），支持左右箭头、指示点、
// 触摸滑动、键盘左右键与自动轮播（悬停 / 聚焦 / 触摸时暂停，系统开启减弱动效时关闭）。
// 公式纯 CSS/HTML 排版（无需额外依赖）；每条公式横排在一条线上，超宽时公式区内部横向滚动（no-scrollbar），
// 避免长公式把卡片或整页撑出横向滚动条；文字区只保留公式下方一行描述。

const AUTOPLAY_MS = 6000;

function Var({ base, sub, sup, up }: { base: ReactNode; sub?: ReactNode; sup?: ReactNode; up?: boolean }) {
  return (
    <span className="whitespace-nowrap">
      {up ? <span>{base}</span> : <span className="italic">{base}</span>}
      {sub !== undefined && <sub className="text-[0.68em] not-italic">{sub}</sub>}
      {sup !== undefined && <sup className="text-[0.68em] not-italic">{sup}</sup>}
    </span>
  );
}

function Fn({ children }: { children: ReactNode }) {
  return <span className="mr-0.5 not-italic">{children}</span>;
}

function Sym({ children }: { children: ReactNode }) {
  return <span className="mx-1 not-italic text-white/55">{children}</span>;
}

function Dot() {
  return <span className="mx-0.5 not-italic">·</span>;
}

function Frac({ num, den }: { num: ReactNode; den: ReactNode }) {
  return (
    <span className="mx-1 inline-flex flex-col items-center self-center text-[0.9em] leading-[1.2]">
      <span className="px-1 pb-[2px]">{num}</span>
      <span className="h-px w-full bg-white/45" />
      <span className="px-1 pt-[2px]">{den}</span>
    </span>
  );
}

function Paren({ children }: { children: ReactNode }) {
  return (
    <span className="mx-0.5 inline-flex items-center">
      <span className="text-[1.5em] font-light leading-none text-white/60">(</span>
      {children}
      <span className="text-[1.5em] font-light leading-none text-white/60">)</span>
    </span>
  );
}

function Sum({ lower, upper }: { lower: ReactNode; upper?: ReactNode }) {
  return (
    <span className="mx-0.5 inline-flex flex-col items-center self-center leading-none not-italic">
      {upper !== undefined && <span className="text-[0.62em] text-white/70">{upper}</span>}
      <span className="text-[1.55em] leading-[0.95]">∑</span>
      <span className="text-[0.62em] text-white/70">{lower}</span>
    </span>
  );
}

function Sqrt({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center whitespace-nowrap">
      <span className="not-italic">√</span>
      <span className="overline">{children}</span>
    </span>
  );
}

// 公式行：所有等式横排在一条线上（超宽时整体横向滚动），字号随视口放大
function Eq({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap">{children}</span>
  );
}

const modelFormulas: Record<string, ReactNode> = {
  perp: (
    <div className="no-scrollbar flex flex-col items-center gap-3 overflow-x-auto py-2 text-[15px] leading-8 min-[360px]:text-base sm:flex-row sm:items-center sm:gap-10 sm:text-lg lg:gap-12 lg:text-[22px] lg:leading-8">
      <Eq>
        <Var base="F" sub="t" sup="ann" />
        <Sym>=</Sym>
        <Var base="f" sub="t" />
        <Sym>×</Sym>
        <Frac num="24" den={<Var base="Δ" sub="h" />} />
        <Sym>×</Sym>
        <span>365</span>
      </Eq>
      <Eq>
        <Var base="b" sub="t" />
        <Sym>=</Sym>
        <Fn>ln</Fn>
        <Paren>
          <Frac num={<Var base="P" sub="t" sup="perp" />} den={<Var base="P" sub="t" sup="spot" />} />
        </Paren>
      </Eq>
      <Eq>
        <Var base="z" sub="t" sup="b" />
        <Sym>=</Sym>
        <Frac
          num={
            <>
              <Var base="b" sub="t" />
              <Sym>−</Sym>
              <Var base="μ" sub="t" sup="30" />
            </>
          }
          den={<Var base="σ" sub="t" sup="30" />}
        />
      </Eq>
    </div>
  ),
  equity: (
    <div className="no-scrollbar flex flex-col items-center gap-3 overflow-x-auto py-2 text-[15px] leading-8 min-[360px]:text-base sm:flex-row sm:items-center sm:gap-10 sm:text-lg lg:gap-12 lg:text-[22px] lg:leading-8">
      <Eq>
        <Var base="RM" sub="i" up />
        <Sym>=</Sym>
        <Frac
          num={
            <>
              <Sum upper={<span className="italic">t−1</span>} lower={<span className="italic">τ=t−12</span>} />
              <Var base="ε" sub="i,τ" />
            </>
          }
          den={
            <>
              <Var base="σ" />
              <Paren>
                <Var base="ε" sub="i" />
              </Paren>
              <Sqrt>12</Sqrt>
            </>
          }
        />
      </Eq>
      <Eq>
        <Var base="S" sub="i" />
        <Sym>=</Sym>
        <span>0.55</span>
        <Dot />
        <Var base="z" up />
        <Paren>
          <Var base="RM" sub="i" up />
        </Paren>
        <Sym>+</Sym>
        <span>0.35</span>
        <Dot />
        <Var base="z" up />
        <Paren>
          <Var base="Q" sub="i" />
        </Paren>
        <Sym>+</Sym>
        <span>0.10</span>
        <Dot />
        <Var base="z" up />
        <Paren>
          <Var base="V" sub="i" />
        </Paren>
      </Eq>
    </div>
  ),
  metals: (
    <div className="no-scrollbar flex flex-col items-center gap-3 overflow-x-auto py-2 text-[15px] leading-8 min-[360px]:text-base sm:flex-row sm:items-center sm:gap-10 sm:text-lg lg:gap-12 lg:text-[22px] lg:leading-8">
      <Eq>
        <Var base="s" sub="t" />
        <Sym>=</Sym>
        <Fn>ln</Fn>
        <Paren>
          <Var base="P" sub="t" sup="Au" />
        </Paren>
        <Sym>−</Sym>
        <Fn>ln</Fn>
        <Paren>
          <Var base="P" sub="t" sup="Ag" />
        </Paren>
      </Eq>
      <Eq>
        <Var base="τ" />
        <Sym>=</Sym>
        <Frac
          num={
            <>
              <Fn>ln</Fn>
              <span>2</span>
            </>
          }
          den={<Var base="κ" />}
        />
      </Eq>
    </div>
  ),
  cta: (
    <div className="no-scrollbar flex flex-col items-center gap-3 overflow-x-auto py-2 text-[15px] leading-8 min-[360px]:text-base sm:flex-row sm:items-center sm:gap-10 sm:text-lg lg:gap-12 lg:text-[22px] lg:leading-8">
      <Eq>
        <Var base="r̃" sub="i,h" />
        <Sym>=</Sym>
        <Frac
          num={
            <>
              <Fn>ln</Fn>
              <Paren>
                <Frac num={<Var base="P" sub="i,t" />} den={<Var base="P" sub="i,t−h" />} />
              </Paren>
            </>
          }
          den={
            <>
              <Var base="σ" sub="i" />
              <Sqrt>h</Sqrt>
            </>
          }
        />
      </Eq>
      <Eq>
        <Var base="TSM" sub="i" up />
        <Sym>=</Sym>
        <Frac num="1" den="4" />
        <Sum lower={<span className="italic">h</span>} />
        <Fn>tanh</Fn>
        <Paren>
          <Var base="r̃" sub="i,h" />
          <Var base="λ" />
        </Paren>
      </Eq>
      <Eq>
        <Var base="S" sub="i" />
        <Sym>=</Sym>
        <span>0.7</span>
        <Dot />
        <Var base="TSM" sub="i" up />
        <Sym>+</Sym>
        <span>0.3</span>
        <Dot />
        <Var base="C" sub="i" />
      </Eq>
    </div>
  ),
  g10fx: (
    <div className="no-scrollbar flex flex-col items-center gap-3 overflow-x-auto py-2 text-[15px] leading-8 min-[360px]:text-base sm:flex-row sm:items-center sm:gap-10 sm:text-lg lg:gap-12 lg:text-[22px] lg:leading-8">
      <Eq>
        <Var base="c" sub="i" />
        <Sym>=</Sym>
        <Var base="i" sub="i" sup="3M" />
        <Sym>−</Sym>
        <Var base="i" sub="USD" sup="3M" />
      </Eq>
      <Eq>
        <Var base="m" sub="i" />
        <Sym>=</Sym>
        <Fn>ln</Fn>
        <Paren>
          <Frac num={<Var base="S" sub="i,t−1" />} den={<Var base="S" sub="i,t−12" />} />
        </Paren>
      </Eq>
      <Eq>
        <Var base="s" sub="i" />
        <Sym>=</Sym>
        <span>0.6</span>
        <Dot />
        <Var base="z" sub="i" sup="c" />
        <Sym>+</Sym>
        <span>0.4</span>
        <Dot />
        <Var base="z" sub="i" sup="m" />
      </Eq>
    </div>
  ),
};

export function QuantModelsSection() {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].home.quant;
  const items = copy.items;
  const count = items.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback(
    (next: number) => {
      if (count <= 0) return;
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (paused || count <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const t = event.touches[0];
    if (t) touchStart.current = { x: t.clientX, y: t.clientY };
    setPaused(true);
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    setPaused(false);
    if (!start) return;
    const t = event.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? index + 1 : index - 1);
    }
  }

  return (
    <section
      id="models"
      aria-roledescription="carousel"
      aria-label={copy.title}
      onKeyDown={handleKeyDown}
      className="snap-start snap-stop-always flex min-h-[100svh] items-center border-t border-white/5 px-4 py-16 sm:px-6 md:px-10 lg:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div
          className="overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex items-stretch transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
          >
            {items.map((item, i) => {
              const active = i === index;
              return (
                <article
                  key={item.key}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} / ${count}`}
                  aria-hidden={!active}
                  className="w-full shrink-0 px-0.5 sm:px-1"
                >
                  <div className="flex h-full flex-col justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-8 lg:p-10">
                    <div className="min-w-0 px-1 py-2 font-serif text-white/90">
                      {modelFormulas[item.key]}
                    </div>

                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label={copy.title}>
          {items.map((item, i) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={item.title}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 ${
                i === index ? "w-7 bg-white" : "w-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
