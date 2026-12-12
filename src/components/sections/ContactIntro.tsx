import { Star } from "@/app/(site)/_home/decor";

/*
 * Сторінка /contact, секція 1: заголовок і підзаголовок.
 * За референсами: заголовок по центру між двома тонкими лініями `accent`, під ним
 * рукописний рядок і підзаголовок. Розкладка однакова на всіх ширинах, текст по центру.
 */

export function ContactIntro() {
  return (
    <section id="contact-intro" aria-labelledby="contact-intro-title" className="mt-section text-center">
      <p className="font-script text-script-sm text-accent-ink md:text-script">Let&apos;s talk</p>
      <div className="mt-2 flex items-center gap-4">
        <span aria-hidden="true" className="flex-1 border-t border-accent" />
        <Star />
        <h1 id="contact-intro-title" className="text-display-sm md:text-display">
          Contacts
        </h1>
        <Star />
        <span aria-hidden="true" className="flex-1 border-t border-accent" />
      </div>
      <p className="mx-auto mt-4 text-lead text-ink-muted lg:w-2/3">
        Tell me about your project or just say hi. I reply within one business day.
      </p>
    </section>
  );
}
