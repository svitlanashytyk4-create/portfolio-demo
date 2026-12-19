"use client";

import { useRef } from "react";
import { Star } from "@/app/(site)/[lang]/_home/decor";
import { MOTION_OK, gsap, useGSAP } from "./gsap";

/*
 * Зірочка, що пливе за курсором (один раз на весь сайт, у layout). Звичайний курсор лишається.
 *
 * - рух миші: зірочка наздоганяє курсор трохи збоку, щоб не закривати текст, і котиться дорогою;
 * - посилання чи кнопка: зірочка більшає, навколо курсора розкривається тонке коло;
 * - клік: з місця кліку розлітаються маленькі зірочки;
 * - поле форми або курсор поза вікном: зірочка ховається.
 *
 * Лише для миші й коли рух не вимкнено в системі. Декор: кліків не перехоплює, скрінрідер його не бачить.
 */

const MOUSE = `${MOTION_OK} and (hover: hover) and (pointer: fine)`;
const INTERACTIVE = "a[href], button, summary, [role='button']";
const FIELD = "input, textarea, select, [contenteditable='true']";
/** Відступ зірочки від курсора, px. */
const OFFSET = 20;
/** Як далеко розлітаються зірочки від кліку, px. */
const BURST = 36;
const SPARKS = 6;

export function CursorStar() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        MOUSE,
        () => {
          gsap.set("[data-follow], [data-burst]", { xPercent: -50, yPercent: -50 });

          const starX = gsap.quickTo("[data-follow='star']", "x", { duration: 0.6, ease: "power3" });
          const starY = gsap.quickTo("[data-follow='star']", "y", { duration: 0.6, ease: "power3" });
          const roll = gsap.quickTo("[data-follow='star']", "rotation", { duration: 0.9, ease: "power3" });
          const ringX = gsap.quickTo("[data-follow='ring']", "x", { duration: 0.2, ease: "power3" });
          const ringY = gsap.quickTo("[data-follow='ring']", "y", { duration: 0.2, ease: "power3" });

          // Анімації створено один раз і на паузі: обробники подій їх лише запускають.
          const show = gsap.to(root.current, { autoAlpha: 1, duration: 0.3, paused: true });
          const hover = gsap
            .timeline({ paused: true, defaults: { duration: 0.35, ease: "power3.out" } })
            .to("[data-star]", { scale: 1.6 }, 0)
            .fromTo("[data-ring]", { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1 }, 0);
          const burst = gsap.timeline({ paused: true }).fromTo(
            "[data-spark]",
            { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1 },
            {
              x: (i: number) => Math.cos((i / SPARKS) * Math.PI * 2) * BURST,
              y: (i: number) => Math.sin((i / SPARKS) * Math.PI * 2) * BURST,
              scale: 0.3,
              rotation: 90,
              autoAlpha: 0,
              duration: 0.6,
              ease: "power2.out",
              immediateRender: false,
            },
          );

          let placed = false;

          const onMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;
            const { clientX: x, clientY: y } = event;
            if (!placed) {
              // Перша поява: одразу біля курсора, а не польотом з кута екрана.
              placed = true;
              starX(x + OFFSET, x + OFFSET);
              starY(y + OFFSET, y + OFFSET);
              ringX(x, x);
              ringY(y, y);
            } else {
              starX(x + OFFSET);
              starY(y + OFFSET);
              ringX(x);
              ringY(y);
            }
            roll((x + y) * 0.5);

            const target = event.target instanceof Element ? event.target : null;
            if (target?.closest(FIELD)) show.reverse();
            else show.play();
            if (target?.closest(INTERACTIVE)) hover.play();
            else hover.reverse();
          };

          const onDown = (event: PointerEvent) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return;
            if (event.target instanceof Element && event.target.closest(FIELD)) return;
            gsap.set("[data-burst]", { x: event.clientX, y: event.clientY });
            burst.restart();
          };

          const onLeave = () => {
            placed = false;
            show.reverse();
          };

          const page = document.documentElement;
          window.addEventListener("pointermove", onMove, { passive: true });
          window.addEventListener("pointerdown", onDown, { passive: true });
          page.addEventListener("pointerleave", onLeave);
          return () => {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerdown", onDown);
            page.removeEventListener("pointerleave", onLeave);
          };
        },
        root,
      );
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none invisible fixed left-0 top-0 z-50 opacity-0">
      <div data-follow="ring" className="absolute left-0 top-0">
        <div data-ring="" className="invisible size-12 rounded-full border border-accent" />
      </div>
      <div data-follow="star" className="absolute left-0 top-0">
        <div data-star="">
          <Star className="size-4" />
        </div>
      </div>
      <div data-burst="" className="absolute left-0 top-0 grid place-items-center">
        {Array.from({ length: SPARKS }, (_, i) => (
          <div key={i} data-spark="" className="invisible col-start-1 row-start-1">
            <Star className="size-3" />
          </div>
        ))}
      </div>
    </div>
  );
}
