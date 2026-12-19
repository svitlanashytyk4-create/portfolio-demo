"use client";

import { useRef, type ReactNode } from "react";
import { MOTION_OK, MOTION_REDUCED, SplitText, gsap, useGSAP } from "./gsap";

/*
 * Поява першого екрана сторінки. Обгортає секцію (сама обгортка без розмітки й місця на сторінці,
 * display: contents) і по черзі показує елементи з атрибутом data-hero:
 *
 *   label   — мітка: рукописний рядок, рядок з лінією й зірочкою, посилання «назад»;
 *   title   — заголовок, з'являється по словах;
 *   text    — текст під заголовком;
 *   actions — кнопки;
 *   photo   — фото чи арка, розкривається згори вниз;
 *   extra   — дрібні деталі наостанок (плашка, факти).
 *
 * Кілька елементів одного виду з'являються по черзі в порядку на сторінці. Увесь вихід — до 1,5 с.
 *
 * Щоб екран не блимав, елементи data-hero сховані з першого кадру стилем у globals.css
 * Без JavaScript їх показує <noscript> у layout,
 * а якщо скрипт так і не запустився — запобіжна CSS-анімація за 2,5 с.
 *
 * Якщо рух у системі вимкнено, усе з'являється в тому самому порядку, але лише з прозорості:
 * без зсувів, масштабування, появи по словах і розкриття фото.
 */

/** Початок кожного виду від старту, с. Тривалості підібрані так, щоб усе закінчилось до 1,5 с. */
const AT = { label: 0, title: 0.15, text: 0.55, actions: 0.7, photo: 0.2, extra: 1 } as const;

export function HeroReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, reduced: MOTION_REDUCED }, (context) => {
        const reduced = Boolean(context.conditions?.reduced);
        const items = gsap.utils.toArray<HTMLElement>("[data-hero]", root.current);
        // Видимі вже зараз — спрацював запобіжник або стилі не сховали: анімувати пізно, інакше буде блимання.
        if (items.length === 0 || getComputedStyle(items[0]).visibility !== "hidden") return;

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          // Один раз: після повернення на сторінку перший екран уже стоїть на місці.
          onComplete: () => items.forEach((el) => (el.dataset.shown = "")),
        });
        const of = (kind: keyof typeof AT) => items.filter((el) => el.dataset.hero === kind);

        if (reduced) {
          for (const kind of Object.keys(AT) as (keyof typeof AT)[]) {
            const targets = of(kind);
            if (targets.length) tl.from(targets, { autoAlpha: 0, duration: 0.5, ease: "power1.out", stagger: 0.1 }, AT[kind]);
          }
          return;
        }

        /** Звичайна поява знизу з прозорості; вид без елементів на сторінці пропускаємо. */
        const rise = (kind: keyof typeof AT, vars: gsap.TweenVars = {}) => {
          const targets = of(kind);
          if (targets.length) tl.from(targets, { autoAlpha: 0, y: 16, duration: 0.5, stagger: 0.1, ...vars }, AT[kind]);
        };

        rise("label", { stagger: 0.08 });

        for (const title of of("title")) {
          gsap.set(title, { autoAlpha: 1 });
          const split = SplitText.create(title, { type: "words" });
          tl.from(
            split.words,
            {
              autoAlpha: 0,
              yPercent: 60,
              duration: 0.6,
              stagger: { amount: 0.35 },
              // Після появи повертаємо заголовок до звичайного тексту (без обгорток на кожне слово).
              onComplete: () => split.revert(),
            },
            AT.title,
          );
        }

        rise("text");
        rise("actions");
        const photos = of("photo");
        if (photos.length) {
          tl.fromTo(
            photos,
            { autoAlpha: 1, clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut", stagger: 0.1, clearProps: "clipPath" },
            AT.photo,
          );
        }
        rise("extra", { y: 0, scale: 0.95 });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
