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

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<MarketLanguage>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (stored === "zh_cn" || stored === "zh_tw" || stored === "en") {
      setLanguageState(stored);
    }
  }, []);

  const setLanguage = (nextLanguage: MarketLanguage) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem(storageKey, nextLanguage);
  };

  const value = useMemo(() => ({ language, setLanguage }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useSiteLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useSiteLanguage must be used within LanguageProvider");
  return context;
}
