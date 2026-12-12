/*
 * Мови сайту й адреси. Англійська — за замовчуванням і без префікса (`/`, `/work`),
 * українська — з префіксом `/uk` (`/uk`, `/uk/work`). Усередині Next.js обидві версії живуть
 * у src/app/(site)/[lang]/; англійські адреси без префікса туди переписує src/proxy.ts.
 *
 * Файл без серверних залежностей: його беруть і серверні, і клієнтські компоненти.
 */

export const locales = ["en", "uk"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Мітка мови для Open Graph. */
export const ogLocales: Record<Locale, string> = { en: "en_US", uk: "uk_UA" };

/**
 * Адреса сторінки потрібною мовою. `path` — англійська адреса без префікса,
 * можна з якорем: localePath("uk", "/work") → "/uk/work", localePath("uk", "/#contacts") → "/uk#contacts",
 * localePath("en", "/work") → "/work".
 */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/**
 * Прибирає префікс мови з адреси: "/uk/work" → "/work", "/uk" → "/", "/work" → "/work".
 * Внутрішній префікс "/en" (після переписування в proxy) теж прибирається.
 */
export function stripLocale(pathname: string): string {
  for (const locale of locales) {
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1);
  }
  return pathname;
}

/** Мова за адресою в браузері. */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/")[1] ?? "";
  return isLocale(first) && first !== defaultLocale ? first : defaultLocale;
}
