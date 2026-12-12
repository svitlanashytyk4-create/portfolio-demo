import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import keystaticConfig from "../../../../../keystatic.config";

/*
 * Читання кейсів з Keystatic: файли src/content/work/<slug>.mdoc.
 * Сайт читає їх із файлів проєкту під час збірки. На живому сайті збереження в адмінці —
 * це коміт у main, після якого Vercel збирає сайт заново, тож сторінки завжди свіжі.
 */

const reader = createReader(process.cwd(), keystaticConfig);

/**
 * Скільки живе кеш кейсів. На сайті кейси змінюються лише з новим деплоєм, тому «max».
 * У dev — секунди, щоб кейс, збережений у локальній адмінці, з'являвся після оновлення сторінки.
 */
function setWorksCacheLife() {
  if (process.env.NODE_ENV === "development") cacheLife("seconds");
  else cacheLife("max");
}

export interface Work {
  slug: string;
  title: string;
  role: string;
  year: number;
  order: number;
  tags: string[];
  summary: string;
  cover: string;
  coverAlt: string;
  ogImage: string | null;
  /** Текст кейсу як дерево Markdoc, готове до рендеру (звичайні об'єкти, щоб його можна було кешувати). */
  content: RenderableTreeNode;
}

/** Дані для картки кейсу на сторінці /work. */
export type WorkSummary = Pick<Work, "slug" | "title" | "summary" | "cover" | "coverAlt">;

/** Опубліковані кейси (без чернеток) за полем «Order»: 1 — перший. */
export async function getPublishedWorks(): Promise<WorkSummary[]> {
  "use cache";
  setWorksCacheLife();
  const entries = await reader.collections.work.all();
  return entries
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => a.entry.order - b.entry.order)
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      summary: entry.summary,
      cover: entry.cover,
      coverAlt: entry.coverAlt,
    }));
}

/** Slug'и опублікованих кейсів, у тому самому порядку. */
export async function getPublishedSlugs(): Promise<string[]> {
  return (await getPublishedWorks()).map((work) => work.slug);
}

/** Один опублікований кейс або null, якщо його немає чи це чернетка. */
export async function getWork(slug: string): Promise<Work | null> {
  "use cache";
  setWorksCacheLife();
  const entry = await reader.collections.work.read(slug, { resolveLinkedFiles: true });
  if (!entry || entry.draft) return null;

  // Картинки з тексту рендерить компонент CaseImage (next/image), див. CaseContent.tsx.
  const tree = Markdoc.transform(entry.content.node, {
    nodes: { image: { ...Markdoc.nodes.image, render: "CaseImage" } },
  });

  return {
    slug,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: [...entry.tags],
    summary: entry.summary,
    cover: entry.cover,
    coverAlt: entry.coverAlt,
    ogImage: entry.ogImage,
    // Markdoc повертає екземпляри класів; кеш приймає лише звичайні об'єкти.
    content: JSON.parse(JSON.stringify(tree)) as RenderableTreeNode,
  };
}
