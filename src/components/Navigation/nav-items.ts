/*
 * Пункти головного меню. Окремий файл без "use client", щоб їх могли брати
 * і клієнтське меню (Navigation), і серверні компоненти (футер).
 */

export interface NavItem {
  /** Текст пункту. Набирай звичайними літерами: великими їх робить меню. */
  label: string;
  /** Адреса розділу або сторінки. */
  href: string;
}

export const defaultNavItems: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About me", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Works", href: "/work" },
  { label: "Contacts", href: "/contact" },
];

/**
 * `href` пункту меню для поточної сторінки: "/" → "/#home", "/about" → "/about",
 * "/contact" → "/contact", "/work" і кейси "/work/<slug>" → "/work".
 * Так само для української версії з її пунктами: "/uk" → "/uk#home", "/uk/work/<slug>" → "/uk/work".
 * Пункт-якір головної (Services) не відповідає жодній сторінці. Для сторінки без пункту в меню — undefined.
 */
export function currentNavHref(pathname: string, items: NavItem[] = defaultNavItems): string | undefined {
  const home = items.find((item) => item.href.endsWith("#home"));
  if (home && pathname === (home.href.split("#")[0] || "/")) return home.href;
  return items.find(
    (item) => !item.href.includes("#") && (item.href === pathname || pathname.startsWith(`${item.href}/`)),
  )?.href;
}
