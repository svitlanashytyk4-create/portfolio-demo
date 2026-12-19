import { ScrollReveal } from "@/animations/ScrollReveal";
import { Rule, Star } from "./decor";
import { Button } from "@/components/Button/Button";
import { WorkCard } from "@/components/WorkCard/WorkCard";
import { isPreviewAsset } from "../work/_data/preview";
import { getWorks } from "../work/_data/works";
import { localePath } from "@/i18n/config";
import { Accent } from "@/i18n/Accent";
import { getDictionary, getLocale } from "@/i18n/server";

/*
 * Головна, розділ «Роботи» (#works): перші три опубліковані кейси з Keystatic за полем «Order»
 * і кнопка на сторінку всіх робіт /work. Поки опублікованих кейсів немає, розділ не показується.
 *
 * Розкладка: заголовок ліворуч, короткий текст праворуч (як у «Послугах»);
 * картки до 768 px одна під одною, від 768 px — по дві, від 1024 px — по три в ряд; кнопка по центру.
 */

const HOME_WORKS_LIMIT = 3;

export async function HomeWorks() {
  const locale = await getLocale();
  const t = (await getDictionary()).home.works;
  const works = (await getWorks(locale)).slice(0, HOME_WORKS_LIMIT);
  if (works.length === 0) return null;

  // Власний ScrollReveal: розділ у <Suspense> і може з'явитися пізніше за решту сторінки.
  return (
    <ScrollReveal>
    <section id="works" aria-labelledby="works-title" className="mt-section pt-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col">
          <p data-reveal="text" className="font-script text-script-sm text-accent-ink md:text-script">{t.script}</p>
          <div data-reveal="mark" className="flex items-center gap-2">
            <Rule width={81} strokeWidth={2} />
            <Star />
            <span className="ml-4 text-caption uppercase">{t.label}</span>
          </div>
          <h2 data-reveal="title" id="works-title" className="mt-4 text-display-sm">
            <Accent text={t.title} />
          </h2>
        </div>
        <p data-reveal="text" className="text-body text-ink-muted md:max-w-xs">{t.text}</p>
      </div>

      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {works.map((work) => (
          <li key={work.slug} data-reveal="card" className="grid">
            <WorkCard
              title={work.title}
              description={work.summary}
              href={localePath(locale, `/work/${work.slug}`)}
              image={work.cover}
              unoptimized={isPreviewAsset(work.cover)}
              imageAlt={work.coverAlt}
            />
          </li>
        ))}
      </ul>

      <div data-reveal="text" className="mt-8 flex justify-center">
        <Button href={localePath(locale, "/work")} variant="secondary" size="lg" arrow>
          {t.viewAll}
        </Button>
      </div>
    </section>
    </ScrollReveal>
  );
}

/**
 * Заглушка на час завантаження (лише в dev: на сайті список кейсів закешований і розділ уже в HTML).
 * Місце під три картки, щоб сторінка не стрибала.
 */
export function HomeWorksFallback() {
  return (
    <div aria-hidden="true" className="mt-section pt-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: HOME_WORKS_LIMIT }, (_, i) => (
          <div key={i} className="aspect-cover border border-line bg-surface" />
        ))}
      </div>
    </div>
  );
}
