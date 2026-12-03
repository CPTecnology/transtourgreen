
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Language = "PT" | "EN";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const LANGUAGE_CHANGE_EVENT = "site-language-change";

function getStoredLanguage(): Language {
  const saved = window.localStorage.getItem("site-language");
  return saved === "PT" || saved === "EN" ? saved : "PT";
}

function getServerLanguage(): Language {
  return "PT";
}

function subscribeToLanguageChanges(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, onChange);
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguageChanges,
    getStoredLanguage,
    getServerLanguage
  );

  useEffect(() => {
    document.documentElement.lang = language === "EN" ? "en" : "pt";
  }, [language]);

  function setLanguage(value: Language) {
    localStorage.setItem("site-language", value);
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage deve ser utilizado dentro de LanguageProvider"
    );
  }

  return context;
}

export function useLocale() {
  const { language } = useLanguage();
  return language === "EN" ? "en" : "pt";
}
