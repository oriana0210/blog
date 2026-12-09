"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import LanguageSwitcher from "@/components/language/LanguageSwitcher";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // True only after hydration on the client; false during SSR, so the
  // theme toggle (which depends on the client-side theme) never mismatches.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  const navItems = [
    { name: t.nav.about, href: "#about" },
    { name: t.nav.projects, href: "#projects" },
    { name: t.nav.experience, href: "#experience" },
    { name: t.nav.skills, href: "#skills" },
    { name: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <nav
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between px-6 transition-all duration-500 md:px-8 ${
          isScrolled
            ? "mt-3 rounded-2xl border border-black/10 bg-white/75 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-black/65"
            : "bg-transparent"
        }`}
      >
        <a href="#hero" className="text-xl font-semibold tracking-wide">
          Yongjia Wang
        </a>

        {/* Desktop */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-black/55 transition hover:text-black dark:text-white/55 dark:hover:text-white"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <LanguageSwitcher />

          {mounted && (
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-black/5 text-sm transition hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              aria-label={t.nav.toggleTheme}
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
          )}
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />

          {mounted && (
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/10"
              aria-label={t.nav.toggleTheme}
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-9 w-9 items-center justify-center text-xl"
            aria-label={t.nav.toggleMenu}
          >
            {isOpen ? "×" : "☰"}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="mx-4 mt-2 rounded-2xl border border-black/10 bg-white/95 p-6 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-black/95 md:hidden">
          <ul className="flex flex-col gap-5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-lg"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
