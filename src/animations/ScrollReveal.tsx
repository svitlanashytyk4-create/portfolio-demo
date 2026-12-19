"use client";

import { useRef, type ReactNode } from "react";
import { MOTION_OK, MOTION_REDUCED, ScrollTrigger, SplitText, gsap, useGSAP } from "./gsap";

/*
 * Поява вмісту при скролі. Обгортає вміст сторінки (сама без розмітки, display: contents)
 * і показує кожен елемент з атрибутом data-reveal, коли той доходить до нижньої частини екрана:
 *
 *   title — заголовок, з'являється по словах;
 *   mark  — рядок «лінія, зірочка, мітка»: лінія малюється зліва направо, решта виходить за нею;
 *   line  — лінія або блок з рамкою, малюється зліва направо;
 *   drop  — вертикальна лінія, малюється згори вниз;
 *   text  — абзац, кнопка: невеликий підйом з прозорості;
 *   item  — рядок списку, картка, поле форми: помітний підйом, сусідні по черзі;
 *   photo — фото, розкривається згори вниз;
 *   card  — картка кейсу: картки виходять строго одна за одною, вміст картки — слідом за нею.
 *
 * data-parallax — обгортка фото в рамці з overflow-hidden: фото повільно рухається, поки гортаєш.
 * data-reveal-prose — текст, розмітки якого ми не контролюємо (кейс із Keystatic): види добираються за тегами.
 *
 * Кожен елемент з'являється один раз. Що вже показано, лишається видимим і після повернення на сторінку;
 * що проскочили (якір, відновлена позиція скролу, фокус з клавіатури), показуємо одразу.
 * Елементи сховані з першого кадру стилем у globals.css, із тими самими запобіжниками, що й HeroReveal.
 *
 * Якщо рух у системі вимкнено, елементи всіх видів лише проявляються з прозорості, а фото не рухаються за скролом.
 */

/** Верх елемента має піднятися вище цієї частини висоти екрана. */
const ENTER = 0.85;
/** Крок між сусідніми елементами й межа на всю групу, с. */
const STEP = 0.1;
const MAX_SPREAD = 0.6;
/** Черга карток кейсів: пауза між сусідніми картками й між карткою та її вмістом, с. */
const CARD_STEP = 0.3;
const CARD_INNER = 0.15;
/** Те, що видно під першим екраном одразу, чекає, поки почнеться його вихід, с. */
const AFTER_HERO = 0.6;
/** Запас фото (масштаб) і зсув в один бік, % висоти. Зсув не більший за половину запасу; більший запас зрізає краї скриншотів. */
const PARALLAX_SCALE = 1.08;
const PARALLAX_SHIFT = 3.8;

type Kind = "title" | "mark" | "line" | "drop" | "text" | "item" | "photo" | "card";

/** Що вже сховано в очікуванні скролу і що вже показано. Живуть, поки живе сам елемент сторінки. */
const armed = new WeakSet<Element>();
const seen = new WeakSet<Element>();

/** Елементи тексту кейсу: вид за тегом. Абзац із картинкою пропускаємо, у картинки свій атрибут. */
function proseItems(prose: Element): HTMLElement[] {
  return [...prose.querySelectorAll<HTMLElement>("h2, h3, h4, p, li, blockquote, hr, table, pre")].filter(
    (el) => !el.querySelector("[data-reveal]") && !el.parentElement?.closest("li, blockquote, table"),
  );
}

function kindOf(el: HTMLElement): Kind {
  if (el.dataset.reveal) return el.dataset.reveal as Kind;
  if (/^H[2-4]$/.test(el.tagName)) return "title";
  if (el.tagName === "HR") return "line";
  return el.tagName === "LI" ? "item" : "text";
}

function animate(el: HTMLElement, delay: number, reduced: boolean) {
  if (reduced) {
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, delay, duration: 0.6, ease: "power1.out", clearProps: "opacity" });
    return;
  }

  gsap.set(el, { opacity: 1 });
  const base = { delay, ease: "power3.out" };
  const wipe = (target: Element, from: string) =>
    gsap.fromTo(
      target,
      { clipPath: from },
      { ...base, clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power2.inOut", clearProps: "clipPath" },
    );

  switch (kindOf(el)) {
    case "title": {
      const split = SplitText.create(el, { type: "words" });
      gsap.from(split.words, {
        ...base,
        opacity: 0,
        yPercent: 80,
        duration: 0.5,
        stagger: { amount: 0.3 },
        onComplete: () => split.revert(),
      });
      break;
    }
    case "mark": {
      const [line, ...rest] = el.children;
      if (line) wipe(line, "inset(0% 100% 0% 0%)");
      if (rest.length) {
        gsap.from(rest, { ...base, delay: delay + 0.2, opacity: 0, x: -16, duration: 0.6, clearProps: "opacity,transform" });
      }
      break;
    }
    case "line":
      wipe(el, "inset(0% 100% 0% 0%)");
      break;
    case "drop":
    case "photo":
      wipe(el, "inset(0% 0% 100% 0%)");
      break;
    default:
      gsap.from(el, {
        ...base,
        opacity: 0,
        y: { item: 48, card: 64 }[kindOf(el) as string] ?? 28,
        duration: 0.7,
        clearProps: "opacity,transform",
      });
  }
}

export function ScrollReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, reduced: MOTION_REDUCED }, (context) => {
        const reduced = Boolean(context.conditions?.reduced);
        const container = root.current;
        if (!container) return;
        /** Вкладений ScrollReveal відповідає за своє сам. */
        const own = (el: Element) => el.closest("[data-reveal-root]") === container;

        // ---------- Фото рухаються за скролом ----------
        const photos = reduced ? [] : gsap.utils.toArray<HTMLElement>("[data-parallax]", container).filter(own);
        for (const photo of photos) {
          gsap.fromTo(
            photo,
            { yPercent: -PARALLAX_SHIFT, scale: PARALLAX_SCALE },
            {
              yPercent: PARALLAX_SHIFT,
              scale: PARALLAX_SCALE,
              ease: "none",
              scrollTrigger: { trigger: photo.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }

        // ---------- Ховаємо те, що ще не показували ----------
        const all = [
          ...gsap.utils.toArray<HTMLElement>("[data-reveal]", container),
          ...gsap.utils.toArray<HTMLElement>("[data-reveal-prose]", container).flatMap(proseItems),
        ].filter(own);
        const waiting = new Set<HTMLElement>();
        for (const el of all) {
          if (seen.has(el)) continue;
          const box = el.getBoundingClientRect();
          // Відвідувач уже бачить елемент (скрипт запізнився): ховати пізно, інакше буде блимання.
          const onScreen =
            !armed.has(el) &&
            getComputedStyle(el).visibility !== "hidden" &&
            box.top < window.innerHeight &&
            box.bottom > 0;
          if (onScreen) seen.add(el);
          else {
            armed.add(el);
            waiting.add(el);
          }
        }
        gsap.set([...waiting], { opacity: 0 });
        // Далі ховає GSAP, а не стиль у globals.css.
        for (const el of all) el.dataset.shown = "";

        // ---------- Показуємо ----------
        let alive = true;
        let heroDelay = container.querySelector("[data-hero]:not([data-shown])") ? AFTER_HERO : 0;

        /** Коли стартувала (чи стартує) кожна картка й остання з них, за годинником GSAP. */
        const cardStart = new Map<Element, number>();
        let lastCard = -Infinity;

        const reveal = (elements: Iterable<Element>, instantly = false) => {
          if (!alive) return;
          const fresh = all.filter((el) => waiting.has(el) && new Set(elements).has(el));
          if (fresh.length === 0) return;
          for (const el of fresh) {
            waiting.delete(el);
            seen.add(el);
          }
          context.add(() => {
            const passed = fresh.filter((el) => instantly || el.getBoundingClientRect().bottom < 0);
            const visible = fresh.filter((el) => !passed.includes(el));
            if (passed.length) gsap.set(passed, { opacity: 1 });
            const now = gsap.ticker.time;
            const cardOf = (el: HTMLElement) => el.closest("[data-reveal='card']");
            const loose = visible.filter((el) => !cardOf(el)).length;
            const step = Math.min(STEP, MAX_SPREAD / Math.max(loose - 1, 1));
            const inner = new Map<Element, number>();
            let i = 0;
            let cardsBefore = false;
            for (const el of visible) {
              const card = cardOf(el);
              if (!card) {
                // Те, що стоїть після карток (кнопка «всі роботи»), чекає на останню з них.
                const afterCards = cardsBefore ? lastCard + CARD_STEP - now : 0;
                animate(el, Math.max(heroDelay + i++ * step, afterCards), reduced);
              } else if (el === card) {
                // Не раніше, ніж через CARD_STEP після попередньої картки, навіть якщо та вийшла минулим кроком скролу.
                lastCard = Math.max(now + heroDelay + i * step, lastCard + CARD_STEP);
                cardStart.set(card, lastCard);
                cardsBefore = true;
                animate(el, lastCard - now, reduced);
              } else {
                const n = inner.get(card) ?? 0;
                inner.set(card, n + 1);
                const afterCard = (cardStart.get(card) ?? -Infinity) + CARD_INNER - now;
                animate(el, Math.max(afterCard, 0) + n * STEP, reduced);
              }
            }
          });
        };

        // Наступним кадром: на момент запуску Next ще не повернув чи не скинув позицію скролу.
        gsap.delayedCall(0.05, () => {
          if (!alive) return;
          context.add(() => {
            ScrollTrigger.batch([...waiting], {
              // Низ сторінки: елемент, що не може піднятися до межі, з'являється в кінці скролу.
              start: (self: ScrollTrigger) =>
                Math.min(
                  (self.trigger as Element).getBoundingClientRect().top + window.scrollY - window.innerHeight * ENTER,
                  ScrollTrigger.maxScroll(window) - 2,
                ),
              interval: 0.08,
              once: true,
              onEnter: (batch) => reveal(batch),
            });
          });
          gsap.delayedCall(0.3, () => (heroDelay = 0));
        });

        // Запобіжник: висота сторінки могла змінитися (картинки в кейсі), тож після скролу звіряємось з екраном.
        const check = () => {
          reveal([...waiting].filter((el) => el.getBoundingClientRect().top < window.innerHeight * ENTER));
        };
        ScrollTrigger.addEventListener("scrollEnd", check);

        // Фокус з клавіатури не може потрапити на невидиме посилання чи поле.
        const onFocus = (event: FocusEvent) => {
          const target = event.target as Node;
          reveal([...waiting].filter((el) => el.contains(target)), true);
        };
        container.addEventListener("focusin", onFocus);

        // Змінилась висота сторінки — перераховуємо, де що починається.
        const refresh = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause();
        let height = document.body.offsetHeight;
        const resize = new ResizeObserver(() => {
          if (document.body.offsetHeight === height) return;
          height = document.body.offsetHeight;
          refresh.restart(true);
        });
        resize.observe(document.body);

        return () => {
          alive = false;
          ScrollTrigger.removeEventListener("scrollEnd", check);
          container.removeEventListener("focusin", onFocus);
          resize.disconnect();
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} data-reveal-root="" className="contents">
      {children}
    </div>
  );
}
