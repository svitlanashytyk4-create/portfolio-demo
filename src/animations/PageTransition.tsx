import { ViewTransition, type ReactNode } from "react";

/**
 * `<main>` сторінки з плавним перетіканням (crossfade) при переході за посиланням.
 *
 * На сайті два види переходів, і обидва виглядають однаково:
 *   - `<Link>` міняє сторінку без перезавантаження — стару й нову плавно зводить `ViewTransition` тут;
 *   - звичайне `<a>` (меню, кнопки) завантажує сторінку заново — працює правило `@view-transition` у globals.css.
 *
 * Тривалість і «зменшити рух» — теж у globals.css. Браузер без підтримки просто відкриває сторінку одразу.
 * `default="none"`: зміни всередині сторінки (надсилання форми, довантажений розділ) перетікання не запускають.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="auto" exit="auto" default="none">
      <main>{children}</main>
    </ViewTransition>
  );
}
