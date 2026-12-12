import { cookies, draftMode } from "next/headers";
import keystaticConfig from "../../../../../keystatic.config";
import { Button } from "@/components/Button/Button";
import { GITHUB_TOKEN_COOKIE } from "../work/_data/preview";
import { exitPreview } from "./preview-actions";

/*
 * Плашка режиму превʼю: прилипає до низу екрана на всіх сторінках сайту, поки увімкнено превʼю.
 * Відвідувачі її не бачать (превʼю вмикається лише з адмінки). Текст українською: плашку бачить лише Світлана.
 * Якщо вхід в адмінку закінчився (у GitHub-режимі), сайт показує опубліковане, а плашка просить увійти знову.
 */
export async function PreviewBanner() {
  if (!(await draftMode()).isEnabled) return null;

  const signedOut =
    keystaticConfig.storage.kind === "github" && !(await cookies()).get(GITHUB_TOKEN_COOKIE)?.value;

  return (
    <aside
      lang="uk"
      aria-label="Режим превʼю"
      className="sticky bottom-0 z-50 border-t border-accent bg-surface text-ink"
    >
      <div className="mx-auto flex max-w-content flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-8">
        <p role="status" className="text-body">
          {signedOut ? (
            <>
              Режим превʼю, але вхід в адмінку закінчився: зараз видно лише опубліковане.{" "}
              <a href="/keystatic" className="underline underline-offset-4 hover:no-underline">
                Увійти знову
              </a>
            </>
          ) : (
            "Режим превʼю: видно чернетки й зміни, які ще не на сайті. Відвідувачі їх не бачать."
          )}
        </p>
        <form action={exitPreview}>
          <Button type="submit">Вийти з превʼю</Button>
        </form>
      </div>
    </aside>
  );
}
