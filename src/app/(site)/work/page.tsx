import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Rule, Star } from "@/app/(site)/_home/decor";
import { Button } from "@/components/Button/Button";
import { isPreviewAsset } from "./_data/preview";
import { getWorks, type WorkSummary } from "./_data/works";

export const metadata: Metadata = {
  title: "Works — Svitlana, UI designer",
  description: "Case studies by Svitlana, UI/UX designer: interfaces for websites and web products.",
};

/*
 * Сторінка робіт /work: опубліковані кейси з Keystatic у порядку поля «Order», кожен веде на /work/<slug>.
 * Шапка, футер і обгортка — у src/app/(site)/layout.tsx.
 *
 * Розкладка, згори вниз:
 * - вступ: ліворуч рукописний підпис, заголовок і текст; праворуч арка зі змістом (номери й назви кейсів,
 *   посилання на рядки нижче), як арка портрета на головній;
 * - кейси великими рядками з номером 01, 02…: обкладинка в рамці й текст (теги, назва, опис, роль і рік,
 *   кнопка на кейс). Від 1024 px обкладинка чергується ліворуч / праворуч; вужче — обкладинка над текстом;
 * - світла панель із закликом написати й кнопкою на заявку (не `sage`: нижче вже оливковий футер).
 * Поки кейсів немає — коротке повідомлення й кнопка на контакти.
 */
// Сторінка чекає список кейсів цілком. На сайті він закешований до деплою («max»), тож сторінка статична;
// у dev кеш короткий (works.ts), і без цього Next попереджав би про дані під час запиту.
export const instant = false;

/** «Clinic360 — admin panel…» → назва «Clinic360» і підзаголовок «admin panel…». */
function splitTitle(title: string): { name: string; subtitle: string | null } {
  const [name, ...rest] = title.split(" — ");
  return { name, subtitle: rest.length > 0 ? rest.join(" — ") : null };
}

/** 0 → «01». */
function number(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export default async function WorksPage() {
  const works = await getWorks();

  return (
    <main>
      {/* ---------- Вступ ---------- */}
      <section aria-labelledby="works-title" className="mt-section grid items-end gap-8 md:grid-cols-12">
        <div className="flex flex-col self-center md:col-span-7">
          <p className="font-script text-script-sm text-accent-ink md:text-script">Selected projects</p>
          <div className="flex items-center gap-2">
            <Rule width={81} strokeWidth={2} />
            <Star />
            <span className="ml-4 text-caption uppercase">Case studies</span>
          </div>
          <h1 id="works-title" className="mt-4 text-display-sm uppercase md:text-display">
            <span className="block">Works with</span>
            <span className="block text-accent-ink">a story</span>
          </h1>
          <p className="mt-4 text-lead text-ink-muted">
            Learning and personal projects: the task, my part in it, the process and the decisions behind the design.
          </p>
        </div>

        {works.length > 0 && (
          <nav
            aria-label="Projects on this page"
            className="flex flex-col items-center rounded-t-arch border border-line bg-surface px-6 pb-6 pt-section md:col-span-5"
          >
            <Star />
            <p className="mt-2 text-caption uppercase text-ink-muted">In this section</p>
            <ol className="mt-6 flex w-full flex-col">
              {works.map((work, index) => (
                <li key={work.slug} className="border-t border-line first:border-t-0">
                  <a
                    href={`#${work.slug}`}
                    className="group flex items-baseline gap-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <span className="text-body text-accent-ink lining-nums">{number(index)}</span>
                    <span className="text-heading group-hover:underline group-hover:underline-offset-4">
                      {splitTitle(work.title).name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-auto text-accent-ink transition-transform group-hover:translate-y-1"
                    >
                      ↓
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </section>

      {/* ---------- Кейси ---------- */}
      {works.length > 0 ? (
        <ol aria-label="Case studies" className="mt-section flex flex-col">
          {works.map((work, index) => (
            <li key={work.slug}>
              <WorkRow work={work} index={index} />
            </li>
          ))}
        </ol>
      ) : (
        <div className="mt-section flex flex-col items-center gap-4 rounded-t-arch border border-line bg-surface px-8 pb-8 pt-section text-center">
          <Star />
          <p className="text-heading">Case studies are on their way</p>
          <p className="text-body text-ink-muted">
            I&apos;m writing them up right now. Meanwhile, I&apos;m happy to tell you about my projects.
          </p>
          <Button href="/contact" size="lg" arrow>
            Get in touch
          </Button>
        </div>
      )}

      {/* ---------- Заклик написати ---------- */}
      <section
        aria-labelledby="works-cta-title"
        className="mt-section flex flex-col items-center gap-6 border border-line bg-surface p-8 text-center md:flex-row md:justify-between md:text-left"
      >
        <div className="flex flex-col">
          <p className="font-script text-script-sm text-accent-ink md:text-script">Let&apos;s talk</p>
          <h2 id="works-cta-title" className="text-display-sm uppercase">
            Have a project <span className="text-accent-ink">in mind?</span>
          </h2>
          <p className="mt-2 text-body text-ink-muted">Tell me about it, and I&apos;ll reply with the next steps.</p>
        </div>
        <Button href="/#contacts" size="lg" arrow>
          Get in touch
        </Button>
      </section>
    </main>
  );
}

/** Один кейс у списку: номер, обкладинка в рамці й текст. Кожен другий рядок від 1024 px дзеркальний. */
function WorkRow({ work, index }: { work: WorkSummary; index: number }) {
  const { name, subtitle } = splitTitle(work.title);
  const href = `/work/${work.slug}`;
  const mirrored = index % 2 === 1;
  const titleId = `${work.slug}-title`;

  return (
    <article
      id={work.slug}
      aria-labelledby={titleId}
      className="grid scroll-mt-8 items-center gap-8 border-t border-line py-section lg:grid-cols-12"
    >
      {/* Обкладинка в рамці з відступом, як портрет на головній. Дублює кнопку, тому поза фокусом і скрінрідером. */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={`group block border border-line p-3 lg:col-span-7 ${mirrored ? "lg:order-2" : ""}`}
      >
        <div className="relative aspect-cover w-full overflow-hidden bg-surface">
          <Image
            src={work.cover}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            unoptimized={isPreviewAsset(work.cover)}
            className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
          />
        </div>
      </Link>

      <div className={`flex flex-col gap-4 lg:col-span-5 ${mirrored ? "lg:order-1" : ""}`}>
        <div aria-hidden="true" className="flex items-center gap-4">
          <span className="text-display-sm text-accent-ink lining-nums">{number(index)}</span>
          <span className="flex-1 border-t border-accent" />
          <Star />
        </div>

        <p className="text-caption uppercase text-ink-muted">
          {work.draft && <span className="text-danger">Draft · </span>}
          {work.tags.join(" · ")}
        </p>

        <h2 id={titleId} className="flex flex-col gap-2">
          <span className="text-display-sm uppercase">{name}</span>
          {subtitle && <span className="text-lead text-ink-muted first-letter:uppercase">{subtitle}</span>}
        </h2>

        <p className="text-body text-ink-muted">{work.summary}</p>

        <dl className="flex gap-8 border-y border-line py-3">
          {work.role && (
            <div className="flex flex-col">
              <dt className="text-caption uppercase text-ink-muted">Role</dt>
              <dd className="text-body">{work.role}</dd>
            </div>
          )}
          <div className="flex flex-col">
            <dt className="text-caption uppercase text-ink-muted">Year</dt>
            <dd className="text-body lining-nums">{work.year}</dd>
          </div>
        </dl>

        <div className="mt-2">
          <Button href={href} variant="secondary" arrow>
            View case study
          </Button>
        </div>
      </div>
    </article>
  );
}
