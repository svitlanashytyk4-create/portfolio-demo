import type { NavItem } from "@/components/Navigation/nav-items";
import { localePath, type Locale } from "@/i18n/config";
import { dictionaryFor } from "@/i18n/dictionaries";

/** Пункти головного меню й меню у футері потрібною мовою, з адресами цієї мовної версії. */
export function navItemsFor(locale: Locale): NavItem[] {
  const { nav } = dictionaryFor(locale);
  return [
    { label: nav.home, href: localePath(locale, "/#home") },
    { label: nav.about, href: localePath(locale, "/about") },
    { label: nav.services, href: localePath(locale, "/#services") },
    { label: nav.works, href: localePath(locale, "/work") },
    { label: nav.contacts, href: localePath(locale, "/contact") },
  ];
}
