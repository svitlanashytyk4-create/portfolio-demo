"use client";

import { usePathname } from "next/navigation";
import { currentNavHref, type NavItem } from "@/components/Navigation/nav-items";

/*
 * Меню у футері. Пункт сторінки, на якій ми зараз, підкреслений `accent` і має
 * aria-current="page". Поточний пункт визначає та сама функція, що й для шапки
 * (currentNavHref у nav-items.ts), тож шапка й футер завжди збігаються.
 */

const linkClass =
  "text-body text-canvas underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas";

/** `items` — пункти мовою сторінки (navItemsFor у nav.ts), `ariaLabel` — назва меню для скрінрідера. */
export function FooterNav({ items, ariaLabel }: { items: NavItem[]; ariaLabel: string }) {
  const activeHref = currentNavHref(usePathname(), items);

  return (
    <nav aria-label={ariaLabel}>
      <ul className="flex flex-col items-center gap-2">
        {items.map((item) => {
          const current = item.href === activeHref;
          return (
            <li key={item.href} data-reveal="item">
              <a
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`${linkClass} ${current ? "underline decoration-accent decoration-2" : "hover:underline"}`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
