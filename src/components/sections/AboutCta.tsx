import { Button } from "@/components/Button/Button";
import { Star } from "@/app/(site)/[lang]/_home/decor";
import { localePath } from "@/i18n/config";
import { Accent } from "@/i18n/Accent";
import { getDictionary, getLocale } from "@/i18n/server";

/*
 * Сторінка /about, остання секція: заклик написати.
 * Тексти за планом (розділ 3, пункти 3 і 5: погодинно, до двох проєктів, відповідь упродовж дня).
 * Кнопки ведуть на розділи головної: форму заявки (/#contacts) і процес (/#services).
 *
 * Розкладка: по центру; до 768 px кнопки одна під одною, від 768 px — поруч.
 */

export async function AboutCta() {
  const locale = await getLocale();
  const { cta } = (await getDictionary()).about;
  return (
    <section aria-labelledby="about-cta-title" className="mt-section flex flex-col items-center gap-4 text-center">
      <Star />
      <h2 data-reveal="title" id="about-cta-title" className="text-display-sm">
        <Accent text={cta.title} />
      </h2>
      <p data-reveal="text" className="text-body text-ink-muted">{cta.text}</p>
      <div data-reveal="text" className="mt-4 flex flex-col items-center gap-4 md:flex-row">
        <Button href={localePath(locale, "/#contacts")} size="lg" arrow>
          {cta.discuss}
        </Button>
        <Button href={localePath(locale, "/#services")} variant="secondary" size="lg">
          {cta.howIWork}
        </Button>
      </div>
    </section>
  );
}
