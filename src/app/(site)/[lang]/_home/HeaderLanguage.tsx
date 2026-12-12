"use client";

import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher/LanguageSwitcher";
import { localePath, stripLocale, type Locale } from "@/i18n/config";

/**
 * Перемикач мови в шапці. Інша мова веде на ту саму сторінку: /work ↔ /uk/work, /work/clinic360 ↔ /uk/work/clinic360.
 */
export function HeaderLanguage({ current, ariaLabel }: { current: Locale; ariaLabel: string }) {
  const path = stripLocale(usePathname());
  return (
    <LanguageSwitcher
      current={current}
      available={["en", "uk"]}
      hrefs={{ en: localePath("en", path), uk: localePath("uk", path) }}
      ariaLabel={ariaLabel}
    />
  );
}
