"use client";

import { usePathname } from "next/navigation";
import { Navigation, type NavItem } from "@/components/Navigation/Navigation";
import { currentNavHref } from "@/components/Navigation/nav-items";

interface HeaderNavProps {
  /** Пункти меню мовою сторінки (navItemsFor у nav.ts). */
  items: NavItem[];
  ariaLabel: string;
  menuLabel: string;
  closeLabel: string;
}

/** Головне меню в шапці з активним пунктом поточної сторінки (визначається за адресою). */
export function HeaderNav({ items, ...labels }: HeaderNavProps) {
  const pathname = usePathname();
  return <Navigation items={items} activeHref={currentNavHref(pathname, items)} {...labels} />;
}
