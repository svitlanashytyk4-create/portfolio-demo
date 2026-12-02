"use client";

import { usePathname } from "next/navigation";
import { Navigation } from "@/components/Navigation/Navigation";
import { currentNavHref } from "@/components/Navigation/nav-items";

/** Головне меню в шапці з активним пунктом поточної сторінки (визначається за адресою). */
export function HeaderNav() {
  const pathname = usePathname();
  return <Navigation activeHref={currentNavHref(pathname)} />;
}
