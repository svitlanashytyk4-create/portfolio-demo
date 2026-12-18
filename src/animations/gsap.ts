// Єдина точка підключення GSAP для сайту.
// Компоненти з анімаціями імпортують gsap, ScrollTrigger і useGSAP лише звідси,
// щоб плагіни були зареєстровані один раз і однаково всюди.
// Використовувати тільки в клієнтських компонентах ("use client") усередині useGSAP:
// на сервері GSAP нічого не анімує.

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Умови для gsap.matchMedia(): анімуємо лише тим, хто не вимкнув рух у системі
// (так само, як `motion-safe:` у Tailwind).
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const MOTION_REDUCED = "(prefers-reduced-motion: reduce)";

export { gsap, ScrollTrigger, useGSAP };
