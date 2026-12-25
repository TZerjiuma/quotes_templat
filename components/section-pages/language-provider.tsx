"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { MarketLanguage } from "@/lib/i18n/market";

type LanguageContextValue = {
  language: MarketLanguage;
  setLanguage: (language: MarketLanguage) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const storageKey = "tickforge-language";

function isLanguage(value: string | null): value is MarketLanguage {
  return value === "zh_cn" || value === "zh_tw" || value === "en";
}

function htmlLang(language: MarketLanguage) {
  return language === "zh_cn" ? "zh-CN" : language === "zh_tw" ? "zh-TW" : "en";
}

function persistLanguage(language: MarketLanguage) {
  window.localStorage.setItem(storageKey, language);
  document.cookie = `${storageKey}=${language}; path=/; max-age=31536000; samesite=lax`;
  document.documentElement.lang = htmlLang(language);
}

export function LanguageProvider({
  children,
  initialLanguage = "en",
}: {
  children: ReactNode;
  initialLanguage?: MarketLanguage;
}) {
  const [language, setLanguageState] = useState<MarketLanguage>(initialLanguage);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (isLanguage(stored)) {
      if (stored !== initialLanguage) setLanguageState(stored);
      persistLanguage(stored);
      return;
    }
    persistLanguage(initialLanguage);
  }, [initialLanguage]);

  const setLanguage = (nextLanguage: MarketLanguage) => {
    setLanguageState(nextLanguage);
    persistLanguage(nextLanguage);
  };

  const value = useMemo(() => ({ language, setLanguage }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useSiteLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useSiteLanguage must be used within LanguageProvider");
  return context;
}
