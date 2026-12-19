import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Rule, Star } from "@/app/(site)/[lang]/_home/decor";
import { HeroReveal } from "@/animations/HeroReveal";
import { PageTransition } from "@/animations/PageTransition";
import { ScrollReveal } from "@/animations/ScrollReveal";
import { Button } from "@/components/Button/Button";
import { CaseContent } from "../_data/CaseContent";
import { isPreviewAsset } from "../_data/preview";
import { getPublishedSlugs, getWork } from "../_data/works";
import { isLocale, localePath } from "@/i18n/config";
import { Accent } from "@/i18n/Accent";
import { dictionaryFor } from "@/i18n/dictionaries";
import { alternatesFor } from "@/i18n/metadata";

/*
 * Сторінка кейсу /work/<slug>. Дані — з Keystatic (src/content/work/<slug>.mdoc).
 * Чернетки й неіснуючі slug'и віддають 404; у режимі превʼю чернетку видно (див. _data/works.ts). Обидві мови: /work/<slug> і /uk/work/<slug>. Шапка, футер і обгортка — у src/app/(site)/[lang]/layout.tsx.
 *
 * Розкладка: назва, опис і рядок «роль / рік / теги» на всю ширину, під ними обкладинка;
 * текст кейсу вужчою колонкою по центру (від 768 px — 8 колонок із 12), щоб рядки легко читались.
 */

// З Cache Components список не може бути порожнім: поки опублікованих кейсів немає,
// віддаємо заглушку, яка відкриває 404.
const PLACEHOLDER = "__no-cases-yet__";

// Сторінка чекає на дані кейсу цілком, без заглушки-<Suspense>: так неіснуючий slug віддає справжній 404.
// Опубліковані кейси все одно згенеровані під час збірки, тож затримки немає.
export const instant = false;

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return (slugs.length > 0 ? slugs : [PLACEHOLDER]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const work = await getWork(slug, lang);
  if (!work) return {};

  const title = work.title + dictionaryFor(lang).meta.titleSuffix;
  return {
    title,
    description: work.summary,
    alternates: alternatesFor(lang, `/work/${slug}`),
    openGraph: {
      type: "article",
      title,
      description: work.summary,
      images: [{ url: work.ogImage ?? work.cover, alt: work.coverAlt }],
    },
  };
}

export default async function WorkPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const work = await getWork(slug, lang);
  if (!work) notFound();
  const t = dictionaryFor(lang).case;

  const meta = [
    { label: t.role, value: work.role },
    { label: t.year, value: String(work.year) },
    { label: t.tags, value: work.tags.join(", ") },
  ].filter((item) => item.value);

  return (
    <PageTransition>
      {/* Вміст нижче першого екрана з'являється при скролі (data-reveal, src/animations/ScrollReveal.tsx). */}
      <ScrollReveal>
      {/* Перший екран (data-hero) з'являється по черзі: src/animations/HeroReveal.tsx. */}
      <HeroReveal>
      <article aria-labelledby="case-title" className="mt-section flex flex-col gap-8">
        <header className="flex flex-col gap-4">
          <Link
            data-hero="label"
            href={localePath(lang, "/work")}
            className="self-start text-caption text-ink-muted underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span aria-hidden="true">← </span>
            {t.allWorks}
          </Link>
          <div data-hero="label" className="mt-4 flex items-center gap-2">
            <Rule width={81} strokeWidth={2} />
            <Star />
            <span className="ml-4 text-caption uppercase">{t.label}</span>
          </div>
          <h1 data-hero="title" id="case-title" className="text-display-sm md:text-display">
            {work.title}
          </h1>
          <p data-hero="text" className="text-lead">{work.summary}</p>

          {meta.length > 0 && (
            <dl data-hero="text" className="mt-4 flex flex-col gap-4 border-y border-line py-6 md:flex-row md:gap-8">
              {meta.map((item) => (
                <div key={item.label} className="flex flex-col gap-2 md:flex-1">
                  <dt className="text-caption uppercase text-ink-muted">{item.label}</dt>
                  <dd className="text-body lining-nums">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>

        <div data-hero="photo" className="relative aspect-cover w-full overflow-hidden border border-line bg-surface">
          <div data-parallax="" className="absolute inset-0">
            <Image
              src={work.cover}
              alt={work.coverAlt}
              fill
              priority
              unoptimized={isPreviewAsset(work.cover)}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="md:grid md:grid-cols-12">
          <div className="md:col-span-8 md:col-start-3">
            <CaseContent content={work.content} />
          </div>
        </div>
      </article>
      </HeroReveal>

      <section aria-labelledby="case-cta-title" className="mt-section flex flex-col items-center gap-4 text-center">
        <Star />
        <h2 data-reveal="title" id="case-cta-title" className="text-display-sm">
          <Accent text={t.ctaTitle} />
        </h2>
        <div data-reveal="text" className="mt-4 flex flex-col items-center gap-4 md:flex-row">
          <Button href={localePath(lang, "/#contacts")} size="lg" arrow>
            {t.cta}
          </Button>
          <Button href={localePath(lang, "/work")} variant="secondary" size="lg">
            {t.more}
          </Button>
        </div>
      </section>
      </ScrollReveal>
    </PageTransition>
  );
}
