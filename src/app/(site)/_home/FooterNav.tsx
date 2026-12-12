"use client";

import { usePathname } from "next/navigation";
import { currentNavHref, defaultNavItems } from "@/components/Navigation/nav-items";

/*
 * Меню у футері. Пункт сторінки, на якій ми зараз, підкреслений `accent` і має
 * aria-current="page". Поточний пункт визначає та сама функція, що й для шапки
 * (currentNavHref у nav-items.ts), тож шапка й футер завжди збігаються.
 */

const linkClass =
  "text-body text-canvas underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas";

export function FooterNav() {
  const activeHref = currentNavHref(usePathname());

  return (
    <nav aria-label="Footer">
      <ul className="flex flex-col items-center gap-2">
        {defaultNavItems.map((item) => {
          const current = item.href === activeHref;
          return (
            <li key={item.href}>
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
