import { Button } from "@/components/Button/Button";
import { Star } from "@/app/(site)/_home/decor";

/*
 * Сторінка /about, остання секція: заклик написати.
 * Тексти за планом (розділ 3, пункти 3 і 5: погодинно, до двох проєктів, відповідь упродовж дня).
 * Кнопки ведуть на розділи головної: форму заявки (/#contacts) і процес (/#services).
 *
 * Розкладка: по центру; до 768 px кнопки одна під одною, від 768 px — поруч.
 */

export function AboutCta() {
  return (
    <section aria-labelledby="about-cta-title" className="mt-section flex flex-col items-center gap-4 text-center">
      <Star />
      <h2 id="about-cta-title" className="text-display-sm">
        Have a project <span className="text-accent-ink">in mind?</span>
      </h2>
      <p className="text-body text-ink-muted">
        I work hourly and take up to two projects at a time, so yours gets real focus. I reply within a day.
      </p>
      <div className="mt-4 flex flex-col items-center gap-4 md:flex-row">
        <Button href="/#contacts" size="lg" arrow>
          Discuss your project
        </Button>
        <Button href="/#services" variant="secondary" size="lg">
          How I work
        </Button>
      </div>
    </section>
  );
}
