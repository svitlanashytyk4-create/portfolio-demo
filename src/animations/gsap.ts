// Єдина точка підключення GSAP для сайту.
// Компоненти з анімаціями імпортують gsap, плагіни й useGSAP лише звідси,
// щоб плагіни були зареєстровані один раз і однаково всюди.
// Використовувати тільки в клієнтських компонентах ("use client") усередині useGSAP:
// на сервері GSAP нічого не анімує.

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Умови для gsap.matchMedia(). MOTION_OK — звичайний рух (як `motion-safe:` у Tailwind).
// MOTION_REDUCED — рух у системі вимкнено: лише плавне проявлення (opacity), без зсувів,
// масштабування, розкриття фото й паралаксу.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const MOTION_REDUCED = "(prefers-reduced-motion: reduce)";

export { gsap, ScrollTrigger, SplitText, useGSAP };
