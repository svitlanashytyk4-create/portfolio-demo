import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Rule, Star } from "@/app/(site)/[lang]/_home/decor";
import { HeroReveal } from "@/animations/HeroReveal";
import { PageTransition } from "@/animations/PageTransition";
import { ScrollReveal } from "@/animations/ScrollReveal";
import { Button } from "@/components/Button/Button";
import { isPreviewAsset } from "./_data/preview";
import { getWorks, type WorkSummary } from "./_data/works";
import { localePath, type Locale } from "@/i18n/config";
import { Accent } from "@/i18n/Accent";
import type { Dictionary } from "@/i18n/dictionaries";
import { alternatesFor } from "@/i18n/metadata";
import { getDictionary, getLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getDictionary();
  return {
    title: meta.works.title + meta.titleSuffix,
    description: meta.works.description,
    alternates: alternatesFor(await getLocale(), "/work"),
  };
}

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
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.works;
  const works = await getWorks(locale);

  return (
    <PageTransition>
      {/* Вміст нижче першого екрана з'являється при скролі (data-reveal, src/animations/ScrollReveal.tsx). */}
      <ScrollReveal>
      {/* ---------- Вступ: з'являється по черзі (data-hero, src/animations/HeroReveal.tsx) ---------- */}
      <HeroReveal>
      <section aria-labelledby="works-title" className="mt-section grid items-end gap-8 md:grid-cols-12">
        <div className="flex flex-col self-center md:col-span-7">
          <p data-hero="label" className="font-script text-script-sm text-accent-ink md:text-script">{t.script}</p>
          <div data-hero="label" className="flex items-center gap-2">
            <Rule width={81} strokeWidth={2} />
            <Star />
            <span className="ml-4 text-caption uppercase">{t.label}</span>
          </div>
          <h1 data-hero="title" id="works-title" className="mt-4 text-display-sm uppercase md:text-display">
            <span className="block">{t.title.start}</span>
            <span className="block text-accent-ink">{t.title.accent}</span>
          </h1>
          <p data-hero="text" className="mt-4 text-lead text-ink-muted">{t.text}</p>
        </div>

        {works.length > 0 && (
          <nav
            data-hero="photo"
            aria-label={t.tocLabel}
            className="flex flex-col items-center rounded-t-arch border border-line bg-surface px-6 pb-6 pt-section md:col-span-5"
          >
            <Star />
            <p className="mt-2 text-caption uppercase text-ink-muted">{t.tocTitle}</p>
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
                      className="ml-auto text-accent-ink transition-transform motion-safe:group-hover:translate-y-1"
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
      </HeroReveal>

      {/* ---------- Кейси ---------- */}
      {works.length > 0 ? (
        <ol aria-label={t.listLabel} className="mt-section flex flex-col">
          {works.map((work, index) => (
            <li key={work.slug} data-reveal="card">
              <WorkRow work={work} index={index} locale={locale} t={t} />
            </li>
          ))}
        </ol>
      ) : (
        <div data-reveal="item" className="mt-section flex flex-col items-center gap-4 rounded-t-arch border border-line bg-surface px-8 pb-8 pt-section text-center">
          <Star />
          <p className="text-heading">{t.emptyTitle}</p>
          <p className="text-body text-ink-muted">{t.emptyText}</p>
          <Button href={localePath(locale, "/contact")} size="lg" arrow>
            {t.emptyCta}
          </Button>
        </div>
      )}

      {/* ---------- Заклик написати ---------- */}
      <section
        data-reveal="item"
        aria-labelledby="works-cta-title"
        className="mt-section flex flex-col items-center gap-6 border border-line bg-surface p-8 text-center md:flex-row md:justify-between md:text-left"
      >
        <div className="flex flex-col">
          <p data-reveal="text" className="font-script text-script-sm text-accent-ink md:text-script">{t.ctaScript}</p>
          <h2 data-reveal="title" id="works-cta-title" className="text-display-sm uppercase">
            <Accent text={t.ctaTitle} />
          </h2>
          <p data-reveal="text" className="mt-2 text-body text-ink-muted">{t.ctaText}</p>
        </div>
        <Button href={localePath(locale, "/#contacts")} size="lg" arrow>
          {t.cta}
        </Button>
      </section>
      </ScrollReveal>
    </PageTransition>
  );
}

/** Один кейс у списку: номер, обкладинка в рамці й текст. Кожен другий рядок від 1024 px дзеркальний. */
function WorkRow({
  work,
  index,
  locale,
  t,
}: {
  work: WorkSummary;
  index: number;
  locale: Locale;
  t: Dictionary["works"];
}) {
  const { name, subtitle } = splitTitle(work.title);
  const href = localePath(locale, `/work/${work.slug}`);
  const mirrored = index % 2 === 1;
  const titleId = `${work.slug}-title`;

  return (
    <article
      id={work.slug}
      aria-labelledby={titleId}
      className="relative grid scroll-mt-8 items-center gap-8 py-section lg:grid-cols-12"
    >
      <span data-reveal="line" aria-hidden="true" className="absolute inset-x-0 top-0 border-t border-line" />
      {/* Обкладинка в рамці з відступом, як портрет на головній. Дублює кнопку, тому поза фокусом і скрінрідером. */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={`group block border border-line p-3 transition duration-200 ease-out hover:border-ink-muted active:border-ink motion-safe:active:scale-99 lg:col-span-7 ${mirrored ? "lg:order-2" : ""}`}
      >
        <div data-reveal="photo" className="relative aspect-cover w-full overflow-hidden bg-surface">
          <div data-parallax="" className="absolute inset-0">
            <Image
              src={work.cover}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              unoptimized={isPreviewAsset(work.cover)}
              className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-105"
            />
          </div>
        </div>
      </Link>

      <div className={`flex flex-col gap-4 lg:col-span-5 ${mirrored ? "lg:order-1" : ""}`}>
        <div data-reveal="line" aria-hidden="true" className="flex items-center gap-4">
          <span className="text-display-sm text-accent-ink lining-nums">{number(index)}</span>
          <span className="flex-1 border-t border-accent" />
          <Star />
        </div>

        <p data-reveal="text" className="text-caption uppercase text-ink-muted">
          {work.draft && <span className="text-danger">{t.draft} · </span>}
          {work.tags.join(" · ")}
        </p>

        <h2 data-reveal="title" id={titleId} className="flex flex-col gap-2">
          <span className="text-display-sm uppercase">{name}</span>
          {subtitle && <span className="text-lead text-ink-muted first-letter:uppercase">{subtitle}</span>}
        </h2>

        <p data-reveal="text" className="text-body text-ink-muted">{work.summary}</p>

        <dl data-reveal="line" className="flex gap-8 border-y border-line py-3">
          {work.role && (
            <div className="flex flex-col">
              <dt className="text-caption uppercase text-ink-muted">{t.role}</dt>
              <dd className="text-body">{work.role}</dd>
            </div>
          )}
          <div className="flex flex-col">
            <dt className="text-caption uppercase text-ink-muted">{t.year}</dt>
            <dd className="text-body lining-nums">{work.year}</dd>
          </div>
        </dl>

        <div data-reveal="text" className="mt-2">
          <Button href={href} variant="secondary" arrow>
            {t.view}
          </Button>
        </div>
      </div>
    </article>
  );
}
