"use client";

import { LOCALES } from "@/lib/i18n";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

/**
 * 中文 / EN / 日本語 switcher. Rendered in the navbar on desktop and in the
 * mobile bar + menu, so it is reachable without scrolling at any width.
 */
export default function LanguageSwitcher({
  onSelect,
}: {
  onSelect?: () => void;
}) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="flex items-center gap-0.5 rounded-full border border-black/10 bg-black/5 p-0.5 dark:border-white/10 dark:bg-white/5"
    >
      {LOCALES.map((item) => {
        const active = item.code === locale;
        return (
          <button
            key={item.code}
            type="button"
            aria-pressed={active}
            onClick={() => {
              setLocale(item.code);
              onSelect?.();
            }}
            className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
              active
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
