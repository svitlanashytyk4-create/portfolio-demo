import { Star } from "@/app/(site)/[lang]/_home/decor";
import { HeroReveal } from "@/animations/HeroReveal";
import { getDictionary } from "@/i18n/server";

/*
 * Сторінка /contact, секція 1: заголовок і підзаголовок.
 * За референсами: заголовок по центру між двома тонкими лініями `accent`, під ним
 * рукописний рядок і підзаголовок. Розкладка однакова на всіх ширинах, текст по центру.
 */

export async function ContactIntro() {
  const { intro } = (await getDictionary()).contact;
  // З'являється по черзі (data-hero, src/animations/HeroReveal.tsx); лінії й зірочки стоять одразу.
  return (
    <HeroReveal>
    <section id="contact-intro" aria-labelledby="contact-intro-title" className="mt-section text-center">
      <p data-hero="label" className="font-script text-script-sm text-accent-ink md:text-script">{intro.script}</p>
      <div className="mt-2 flex items-center gap-4">
        <span aria-hidden="true" className="flex-1 border-t border-accent" />
        <Star />
        <h1 data-hero="title" id="contact-intro-title" className="text-display-sm md:text-display">
          {intro.title}
        </h1>
        <Star />
        <span aria-hidden="true" className="flex-1 border-t border-accent" />
      </div>
      <p data-hero="text" className="mx-auto mt-4 text-lead text-ink-muted lg:w-2/3">{intro.text}</p>
    </section>
    </HeroReveal>
  );
}
