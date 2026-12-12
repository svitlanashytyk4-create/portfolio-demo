import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import keystaticConfig from "../../../../../../keystatic.config";
import { GITHUB_TOKEN_COOKIE, SLUG_PATTERN, canEditRepo } from "../../../[lang]/work/_data/preview";

/*
 * Вхід у превʼю: /api/preview/start?slug=<slug>. Сюди веде кнопка превʼю в адмінці Keystatic
 * (previewUrl колекції «Work»). Вмикає Draft Mode (cookie браузера) і відкриває /work/<slug>.
 *
 * У GitHub-режимі (живий сайт) пускає лише того, хто увійшов в адмінку й може редагувати репозиторій:
 * перевіряє токен з cookie Keystatic через GitHub. Без входу — відправляє в адмінку.
 * У локальному режимі (npm run dev) перевірки немає: це лише твій комп'ютер.
 */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  if (!slug || !SLUG_PATTERN.test(slug)) {
    return new Response("Невідомий кейс", { status: 400 });
  }

  if (keystaticConfig.storage.kind === "github") {
    const token = (await cookies()).get(GITHUB_TOKEN_COOKIE)?.value;
    if (!token) redirect("/keystatic");
    if (!(await canEditRepo(token))) {
      return new Response("Немає доступу до превʼю", { status: 403 });
    }
  }

  (await draftMode()).enable();
  // Адреса складена з перевіреного slug, а не взята з запиту як є, тож переадресувати кудись чуже не вийде.
  redirect(`/work/${slug}`);
}
