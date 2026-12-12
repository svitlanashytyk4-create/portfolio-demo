import Markdoc, { type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { cacheLife } from "next/cache";
import { cookies, draftMode } from "next/headers";
import keystaticConfig from "../../../../../../keystatic.config";
import type { Locale } from "@/i18n/config";
import { GITHUB_REPO, GITHUB_TOKEN_COOKIE, PREVIEW_ASSET_PREFIX } from "./preview";

/*
 * Читання кейсів з Keystatic: файли src/content/work/<slug>.mdoc.
 *
 * Звичайний режим: сайт читає файли проєкту під час збірки й кешує; чернеток не видно.
 * На живому сайті збереження в адмінці — коміт у main, після якого Vercel збирає сайт заново.
 *
 * Режим превʼю (Next.js Draft Mode, вмикає /api/preview/start з адмінки): кеш не працює, кейси
 * читаються наживо — у GitHub-режимі прямо з гілки main через GitHub API токеном з cookie входу
 * в адмінку, у локальному — з файлів проєкту. Видно чернетки й зміни, які ще не задеплоєно.
 *
 * Мова: для "uk" поля беруться з групи «Ukrainian version» (uk.*); порожнє поле — англійське значення.
 */

/** Читач кейсів: з файлів проєкту або з GitHub (у превʼю) — читають однаково. */
type Reader = ReturnType<typeof createGitHubReader<(typeof keystaticConfig)["collections"], {}>>;

const localReader: Reader = createReader(process.cwd(), keystaticConfig);
const isGitHubStorage = keystaticConfig.storage.kind === "github";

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
  draft: boolean;
  /** Текст кейсу як дерево Markdoc, готове до рендеру (звичайні об'єкти, щоб його можна було кешувати). */
  content: RenderableTreeNode;
}

/** Дані для картки кейсу на сторінці /work і на головній. */
export type WorkSummary = Pick<
  Work,
  "slug" | "title" | "role" | "year" | "tags" | "summary" | "cover" | "coverAlt" | "draft"
>;

/* ---------- Превʼю ---------- */

/** Чи увімкнено превʼю для цього запиту. */
export async function isPreview(): Promise<boolean> {
  return (await draftMode()).isEnabled;
}

/**
 * Читач для превʼю: null, якщо превʼю вимкнене або (у GitHub-режимі) вхід в адмінку закінчився —
 * тоді сайт показує звичайні, опубліковані дані, а плашка просить увійти знову.
 */
async function getPreviewReader(): Promise<{ reader: Reader; remote: boolean } | null> {
  if (!(await isPreview())) return null;
  if (!isGitHubStorage) return { reader: localReader, remote: false };

  const token = (await cookies()).get(GITHUB_TOKEN_COOKIE)?.value;
  if (!token) return null;
  return { reader: createGitHubReader(keystaticConfig, { repo: GITHUB_REPO, ref: "main", token }), remote: true };
}

/**
 * Картинки з GitHub, яких ще немає в задеплоєному сайті, у превʼю віддає /api/preview/asset/…
 * Адреса картинки з Keystatic — `/images/work/<slug>/<файл>` (файл лежить у public/).
 */
function previewAsset(src: string, remote: boolean): string {
  return remote && src.startsWith("/images/") ? `${PREVIEW_ASSET_PREFIX}${src}` : src;
}

/* ---------- Читання ---------- */

/** Поля кейсу, що перекладаються, і українська група до них. */
interface TextFields {
  title: string;
  role: string;
  tags: readonly string[];
  summary: string;
  coverAlt: string;
  uk: { title: string; role: string; tags: readonly string[]; summary: string; coverAlt: string };
}

/** Тексти кейсу потрібною мовою: для "uk" — заповнені українські поля, решта англійською. */
function localizeText(entry: TextFields, locale: Locale) {
  const uk = locale === "uk" ? entry.uk : null;
  return {
    title: uk?.title.trim() || entry.title,
    role: uk?.role.trim() || entry.role,
    tags: [...(uk && uk.tags.length > 0 ? uk.tags : entry.tags)],
    summary: uk?.summary.trim() || entry.summary,
    coverAlt: uk?.coverAlt.trim() || entry.coverAlt,
  };
}

/** Чи є в документі Markdoc хоч якийсь текст (порожній файл чи поле — ні). */
function hasContent(node: Node): boolean {
  return node.children.length > 0;
}

async function loadWorks(
  reader: Reader,
  includeDrafts: boolean,
  locale: Locale,
  remote = false,
): Promise<WorkSummary[]> {
  const entries = await reader.collections.work.all();
  return entries
    .filter(({ entry }) => includeDrafts || !entry.draft)
    .sort((a, b) => a.entry.order - b.entry.order)
    .map(({ slug, entry }) => ({
      slug,
      ...localizeText(entry, locale),
      year: entry.year,
      cover: previewAsset(entry.cover, remote),
      draft: entry.draft,
    }));
}

async function loadWork(
  reader: Reader,
  slug: string,
  includeDrafts: boolean,
  locale: Locale,
  remote = false,
): Promise<Work | null> {
  const entry = await reader.collections.work.read(slug, { resolveLinkedFiles: true });
  if (!entry || (entry.draft && !includeDrafts)) return null;

  const ukNode = locale === "uk" ? entry.uk.content.node : null;
  const ast: Node = ukNode && hasContent(ukNode) ? ukNode : entry.content.node;
  if (remote) {
    for (const node of ast.walk()) {
      if (node.type === "image" && typeof node.attributes.src === "string") {
        node.attributes.src = previewAsset(node.attributes.src, true);
      }
    }
  }

  // Картинки з тексту рендерить компонент CaseImage (next/image), див. CaseContent.tsx.
  const tree = Markdoc.transform(ast, {
    nodes: { image: { ...Markdoc.nodes.image, render: "CaseImage" } },
  });

  return {
    slug,
    ...localizeText(entry, locale),
    year: entry.year,
    order: entry.order,
    cover: previewAsset(entry.cover, remote),
    ogImage: entry.ogImage,
    draft: entry.draft,
    // Markdoc повертає екземпляри класів; кеш приймає лише звичайні об'єкти.
    content: JSON.parse(JSON.stringify(tree)) as RenderableTreeNode,
  };
}

async function getPublishedWorksCached(locale: Locale): Promise<WorkSummary[]> {
  "use cache";
  setWorksCacheLife();
  return loadWorks(localReader, false, locale);
}

async function getPublishedWorkCached(slug: string, locale: Locale): Promise<Work | null> {
  "use cache";
  setWorksCacheLife();
  return loadWork(localReader, slug, false, locale);
}

/** Якщо GitHub у превʼю не відповів, показуємо опубліковане й пишемо помилку в лог сервера. */
async function withPreviewFallback<T>(preview: () => Promise<T>, published: () => Promise<T>): Promise<T> {
  try {
    return await preview();
  } catch (error) {
    console.error("[preview] Не вдалося прочитати кейси з GitHub:", error);
    return published();
  }
}

/**
 * Кейси за полем «Order»: 1 — перший. Звичайно — лише опубліковані (з кешу);
 * у превʼю — разом із чернетками, прочитані наживо.
 */
export async function getWorks(locale: Locale): Promise<WorkSummary[]> {
  const preview = await getPreviewReader();
  if (!preview) return getPublishedWorksCached(locale);
  return withPreviewFallback(
    () => loadWorks(preview.reader, true, locale, preview.remote),
    () => getPublishedWorksCached(locale),
  );
}

/** Slug'и опублікованих кейсів, для generateStaticParams (завжди без чернеток). */
export async function getPublishedSlugs(): Promise<string[]> {
  return (await getPublishedWorksCached("en")).map((work) => work.slug);
}

/**
 * Один кейс або null. Звичайно — лише опублікований (чернетка дає null);
 * у превʼю — і чернетка, прочитаний наживо.
 */
export async function getWork(slug: string, locale: Locale): Promise<Work | null> {
  const preview = await getPreviewReader();
  if (!preview) return getPublishedWorkCached(slug, locale);
  return withPreviewFallback(
    () => loadWork(preview.reader, slug, true, locale, preview.remote),
    () => getPublishedWorkCached(slug, locale),
  );
}

/** Чи опублікований кейс (для виходу з превʼю: куди повернути людину). */
export async function isPublishedWork(slug: string): Promise<boolean> {
  return (await getPublishedWorkCached(slug, "en")) !== null;
}
