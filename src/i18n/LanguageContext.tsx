import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  CATEGORY_LABELS,
  LANGUAGE_OPTIONS,
  LanguageCode,
  UI_TRANSLATIONS,
  UiDictionary,
  getLocalizedItemName,
} from './translations';

const LANG_STORAGE_KEY = 'abartan_language_v1';

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  t: UiDictionary;
  catLabel: (id: keyof (typeof CATEGORY_LABELS)['en']) => string;
  itemName: (id: string, fallback: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function loadStoredLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'bn' || saved === 'hi' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(() => loadStoredLanguage());

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(code: LanguageCode) {
    setLangState(code);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, code);
    } catch {
      // ignore storage errors
    }
  }

  const t = UI_TRANSLATIONS[lang];

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t,
        catLabel: (id) => CATEGORY_LABELS[lang][id] ?? id,
        itemName: (id, fallback) => getLocalizedItemName(id, fallback, lang),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: 'en',
      setLang: () => {},
      t: UI_TRANSLATIONS.en,
      catLabel: (id) => CATEGORY_LABELS.en[id] ?? id,
      itemName: (_id, fallback) => fallback,
    };
  }
  return ctx;
}

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-full border border-glass-border bg-obsidian-card/90 p-0.5 shrink-0"
      role="group"
      aria-label="Select website language"
    >
      {LANGUAGE_OPTIONS.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            title={opt.label}
            className={`min-h-[30px] ${
              compact ? 'px-2 text-[11px]' : 'px-2.5 text-[11.5px]'
            } py-1 rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              active
                ? 'bg-gold-primary text-obsidian font-bold'
                : 'text-muted-sand hover:text-cream-text'
            }`}
          >
            {opt.short}
          </button>
        );
      })}
    </div>
  );
}
