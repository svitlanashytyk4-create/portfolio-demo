import type { Metadata } from "next";
import { Star } from "@/app/(site)/_home/decor";
import { Button } from "@/components/Button/Button";
import { WorkCard } from "@/components/WorkCard/WorkCard";
import { isPreviewAsset } from "./_data/preview";
import { getWorks } from "./_data/works";

export const metadata: Metadata = {
  title: "Works — Svitlana, UI designer",
  description: "Case studies by Svitlana, UI/UX designer: interfaces for websites and web products.",
};

/*
 * Сторінка робіт /work: картки опублікованих кейсів з Keystatic у порядку поля «Order».
 * Кожна картка веде на /work/<slug>. Поки кейсів немає — коротке повідомлення й посилання на контакти.
 * Шапка, футер і обгортка — у src/app/(site)/layout.tsx.
 *
 * Розкладка: заголовок по центру між лініями `accent`, як на /contact;
 * картки до 768 px одна під одною, від 768 px — по дві, від 1024 px — по три в ряд.
 */
// Сторінка чекає список кейсів цілком. На сайті він закешований до деплою («max»), тож сторінка статична;
// у dev кеш короткий (works.ts), і без цього Next попереджав би про дані під час запиту.
export const instant = false;

export default async function WorksPage() {
  const works = await getWorks();

  return (
    <main>
      <section aria-labelledby="works-title" className="mt-section">
        <div className="text-center">
          <p className="font-script text-script-sm text-accent-ink md:text-script">Selected projects</p>
          <div className="mt-2 flex items-center gap-4">
            <span aria-hidden="true" className="flex-1 border-t border-accent" />
            <Star />
            <h1 id="works-title" className="text-display-sm md:text-display">
              Works
            </h1>
            <Star />
            <span aria-hidden="true" className="flex-1 border-t border-accent" />
          </div>
          <p className="mx-auto mt-4 text-lead text-ink-muted lg:w-2/3">
            Learning and personal projects: the task, my part in it, the process and the decisions behind the design.
          </p>
        </div>

        {works.length > 0 ? (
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
        ) : (
          <div className="mt-8 flex flex-col items-center gap-4 border border-line bg-surface p-8 text-center">
            <p className="text-heading">Case studies are on their way</p>
            <p className="text-body text-ink-muted">I&apos;m writing them up right now. Meanwhile, I&apos;m happy to tell you about my projects.</p>
            <Button href="/contact" size="lg" arrow>
              Get in touch
            </Button>
          </div>
        )}
      </section>
    </main>
  );
}
