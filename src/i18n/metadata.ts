import type { Metadata } from "next";
import { localePath, locales, type Locale } from "./config";

/**
 * Посилання на версії сторінки іншими мовами (hreflang) і канонічна адреса — для пошукових систем.
 * `path` — англійська адреса без префікса, наприклад "/work".
 */
export function alternatesFor(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: localePath(locale, path),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])),
      "x-default": path,
    },
  };
}
