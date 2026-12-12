import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Rule, Star } from "@/app/(site)/_home/decor";
import { Button } from "@/components/Button/Button";
import { CaseContent } from "../_data/CaseContent";
import { isPreviewAsset } from "../_data/preview";
import { getPublishedSlugs, getWork } from "../_data/works";

/*
 * Сторінка кейсу /work/<slug>. Дані — з Keystatic (src/content/work/<slug>.mdoc).
 * Чернетки й неіснуючі slug'и віддають 404; у режимі превʼю чернетку видно (див. _data/works.ts). Шапка, футер і обгортка — у src/app/(site)/layout.tsx.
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

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) return {};

  const title = `${work.title} — Svitlana, UI designer`;
  return {
    title,
    description: work.summary,
    openGraph: {
      type: "article",
      title,
      description: work.summary,
      images: [{ url: work.ogImage ?? work.cover, alt: work.coverAlt }],
    },
  };
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) notFound();

  const meta = [
    { label: "Role", value: work.role },
    { label: "Year", value: String(work.year) },
    { label: "Tags", value: work.tags.join(", ") },
  ].filter((item) => item.value);

  return (
    <main>
      <article aria-labelledby="case-title" className="mt-section flex flex-col gap-8">
        <header className="flex flex-col gap-4">
          <Link
            href="/work"
            className="self-start text-caption text-ink-muted underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span aria-hidden="true">← </span>All works
          </Link>
          <div className="mt-4 flex items-center gap-2">
            <Rule width={81} strokeWidth={2} />
            <Star />
            <span className="ml-4 text-caption uppercase">Case study</span>
          </div>
          <h1 id="case-title" className="text-display-sm md:text-display">
            {work.title}
          </h1>
          <p className="text-lead">{work.summary}</p>

          {meta.length > 0 && (
            <dl className="mt-4 flex flex-col gap-4 border-y border-line py-6 md:flex-row md:gap-8">
              {meta.map((item) => (
                <div key={item.label} className="flex flex-col gap-2 md:flex-1">
                  <dt className="text-caption uppercase text-ink-muted">{item.label}</dt>
                  <dd className="text-body lining-nums">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>

        <div className="relative aspect-cover w-full overflow-hidden border border-line bg-surface">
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

        <div className="md:grid md:grid-cols-12">
          <div className="md:col-span-8 md:col-start-3">
            <CaseContent content={work.content} />
          </div>
        </div>
      </article>

      <section aria-labelledby="case-cta-title" className="mt-section flex flex-col items-center gap-4 text-center">
        <Star />
        <h2 id="case-cta-title" className="text-display-sm">
          Have a project <span className="text-accent-ink">in mind?</span>
        </h2>
        <div className="mt-4 flex flex-col items-center gap-4 md:flex-row">
          <Button href="/#contacts" size="lg" arrow>
            Discuss your project
          </Button>
          <Button href="/work" variant="secondary" size="lg">
            More works
          </Button>
        </div>
      </section>
    </main>
  );
}
