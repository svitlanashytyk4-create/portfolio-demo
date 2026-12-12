import { Rule, Star } from "./decor";
import { Button } from "@/components/Button/Button";
import { WorkCard } from "@/components/WorkCard/WorkCard";
import { isPreviewAsset } from "../work/_data/preview";
import { getWorks } from "../work/_data/works";

/*
 * Головна, розділ «Роботи» (#works): перші три опубліковані кейси з Keystatic за полем «Order»
 * і кнопка на сторінку всіх робіт /work. Поки опублікованих кейсів немає, розділ не показується.
 *
 * Розкладка: заголовок ліворуч, короткий текст праворуч (як у «Послугах»);
 * картки до 768 px одна під одною, від 768 px — по дві, від 1024 px — по три в ряд; кнопка по центру.
 */

const HOME_WORKS_LIMIT = 3;

export async function HomeWorks() {
  const works = (await getWorks()).slice(0, HOME_WORKS_LIMIT);
  if (works.length === 0) return null;

  return (
    <section id="works" aria-labelledby="works-title" className="mt-section pt-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col">
          <p className="font-script text-script-sm text-accent-ink md:text-script">Selected work</p>
          <div className="flex items-center gap-2">
            <Rule width={81} strokeWidth={2} />
            <Star />
            <span className="ml-4 text-caption uppercase">Works</span>
          </div>
          <h2 id="works-title" className="mt-4 text-display-sm">
            Recent <span className="text-accent-ink">projects</span>
          </h2>
        </div>
        <p className="text-body text-ink-muted md:max-w-xs">
          Learning and personal projects: what the task was and what I did myself.
        </p>
      </div>

      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {works.map((work) => (
          <li key={work.slug} className="grid">
            <WorkCard
              title={work.title}
              description={work.summary}
              href={`/work/${work.slug}`}
              image={work.cover}
                  unoptimized={isPreviewAsset(work.cover)}
              imageAlt={work.coverAlt}
            />
          </li>
        ))}
      </ul>

      <div className="mt-8 flex justify-center">
        <Button href="/work" variant="secondary" size="lg" arrow>
          View all works
        </Button>
      </div>
    </section>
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
