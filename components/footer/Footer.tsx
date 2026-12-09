"use client";

import { SITE } from "@/lib/site";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-black/10 px-6 py-7 dark:border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs text-black/40 dark:text-white/40 sm:flex-row sm:items-center sm:justify-between">
        <span>
          {SITE.name} · {t.hero.role} · {t.hero.location}
        </span>
        <a
          href={SITE.links.blogRepo}
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:text-black dark:hover:text-white"
        >
          {t.footer.builtWith}
        </a>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
