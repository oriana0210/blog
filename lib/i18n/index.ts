import { en, type Dictionary } from "./en";
import { zh } from "./zh";
import { ja } from "./ja";

export type Locale = "en" | "zh" | "ja";

export type { Dictionary };

export const LOCALES: { code: Locale; label: string; htmlLang: string }[] = [
  { code: "en", label: "EN", htmlLang: "en" },
  { code: "zh", label: "中文", htmlLang: "zh-CN" },
  { code: "ja", label: "日本語", htmlLang: "ja" },
];

export const dictionaries: Record<Locale, Dictionary> = { en, zh, ja };

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "zh" || value === "ja";
}
