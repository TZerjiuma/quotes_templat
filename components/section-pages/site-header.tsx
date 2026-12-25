"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { Manrope } from "next/font/google";
import { isMarketLanguage, marketDictionary, type MarketLanguage } from "@/lib/i18n/market";
import { pageDictionary } from "@/lib/i18n/pages";
import { withBasePath } from "@/lib/base-path";
import { apiUrl } from "@/lib/api-url";
import { useSiteLanguage } from "./language-provider";

const manrope = Manrope({ subsets: ["latin"] });
const fallbackLanguages = ["zh_cn", "zh_tw", "en"] as const;
type LanguageOption = { value: MarketLanguage; label: string };


export function SiteHeader({ activePath = "/" }: { activePath?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [languageOptions, setLanguageOptions] = useState<LanguageOption[]>(
    fallbackLanguages.map((value) => ({ value, label: marketDictionary.zh_cn.languageNames[value] })),
  );
  const { language, setLanguage } = useSiteLanguage();
  const nav = pageDictionary[language].nav;
  const activeLanguage = languageOptions.find((option) => option.value === language)?.label ?? marketDictionary.en.languageNames[language];
  const navigation = [
    [nav.home, "/"],
    [nav.markets, "/markets"],
    [nav.quotes, "/quotes"],
    [nav.strategies, "/strategies"],
    [nav.insights, "/insights"],
    [nav.ecosystem, "/ecosystem"],
    [nav.careers, "/careers"],
  ] as const;

  useEffect(() => {
    setMenuOpen(false);
    setLanguageOpen(false);
  }, [activePath]);

  useEffect(() => {
    if (!menuOpen && !languageOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setLanguageOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setLanguageOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, languageOpen]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadLanguages() {
      try {
        const response = await fetch(apiUrl("/api/market/langs"), { signal: controller.signal, cache: "no-store" });
        if (!response.ok) return;
        const payload = await response.json();
        const rawList = Array.isArray(payload?.data) ? payload.data : payload?.data?.list;
        if (!Array.isArray(rawList)) return;

        const options = rawList.flatMap((item: unknown) => {
          if (typeof item === "string" && isMarketLanguage(item)) {
            return [{ value: item, label: marketDictionary.zh_cn.languageNames[item] }];
          }
          if (typeof item !== "object" || item === null) return [];
          const row = item as Record<string, unknown>;
          const value = row.lang ?? row.code ?? row.value;
          if (typeof value !== "string" || !isMarketLanguage(value)) return [];
          const label = row.name ?? row.label ?? row.title;
          return [{ value, label: typeof label === "string" ? label : marketDictionary.zh_cn.languageNames[value] }];
        });
        if (!controller.signal.aborted && options.length > 0) setLanguageOptions(options);
      } catch {
        // Use built-in languages if the upstream language endpoint is unavailable.
      }
    }

    void loadLanguages();
    return () => controller.abort();
  }, []);

  return (
    <header ref={headerRef} className={`fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-[#080a0e]/85 px-3 backdrop-blur-xl sm:px-4 md:px-8 lg:px-10 ${manrope.className}`}>
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center gap-4" aria-label={nav.mainLabel}>
        <Link href="/" className="flex min-w-0 shrink-0 items-center" aria-label={nav.homeLabel}>
          <img src={withBasePath("/icon.png")} alt="" className="mr-2 h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12" />
          <span className="truncate text-lg font-bold sm:text-xl">Tickforge X</span>
        </Link>

        <ul className="ml-auto hidden items-center gap-4 whitespace-nowrap text-sm text-white/75 lg:flex 2xl:gap-6 2xl:text-base">
          {navigation.map(([label, href]) => (
            <li key={href}>
              <Link href={href} aria-current={href === activePath ? "page" : undefined} className={`transition-colors hover:text-white ${href === activePath ? "font-semibold text-white" : ""}`}>{label}</Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-4">
          <button
            type="button"
            className="order-2 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition hover:bg-white/10 lg:hidden"
            aria-label={menuOpen ? nav.closeMenu : nav.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-site-navigation"
            onClick={() => {
              setMenuOpen((open) => !open);
              setLanguageOpen(false);
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="relative order-1 shrink-0">
            <button
              type="button"
              aria-label={nav.currentLanguage(activeLanguage)}
              aria-expanded={languageOpen}
              aria-controls="site-language-menu"
              onClick={() => {
                setLanguageOpen((open) => !open);
                setMenuOpen(false);
              }}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 px-3 text-sm text-white/80 transition hover:bg-white/[0.06] hover:text-white"
            >
              {activeLanguage}
              <ChevronDown size={15} className={`transition-transform ${languageOpen ? "rotate-180" : ""}`} />
            </button>
            {languageOpen && (
              <div id="site-language-menu" role="menu" className="absolute right-0 top-full z-50 mt-2 min-w-36 rounded-xl border border-white/10 bg-[#101216] p-1.5 shadow-xl">
                {languageOptions.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={language === value}
                    onClick={() => {
                      setLanguage(value);
                      setLanguageOpen(false);
                    }}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition hover:bg-white/[0.08] ${language === value ? "text-white" : "text-white/65"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-site-navigation" className="absolute inset-x-0 top-full border-b border-white/10 bg-[#080a0e]/95 px-4 py-4 shadow-2xl backdrop-blur-xl lg:hidden">
          <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:grid-cols-4">
            {navigation.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={href === activePath ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-lg px-3 py-3 text-sm transition-colors hover:bg-white/[0.06] hover:text-white ${href === activePath ? "font-semibold text-white" : "text-white/70"}`}
                >{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
