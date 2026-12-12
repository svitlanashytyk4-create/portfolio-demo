/*
 * Спільне для режиму превʼю чернеток: репозиторій, cookie з токеном і перевірка доступу.
 *
 * Окремого токена немає: після входу в адмінку Keystatic (GitHub-режим) ставить cookie
 * `keystatic-gh-access-token` з токеном GitHub цієї людини. Ним сайт і читає main у превʼю.
 */

/** Репозиторій із кейсами (той самий, що в keystatic.config.ts). */
export const GITHUB_REPO = "svitlanashytyk4-create/portfolio-demo";

/** Cookie, яку ставить Keystatic після входу через GitHub. */
export const GITHUB_TOKEN_COOKIE = "keystatic-gh-access-token";

/** Адреса, через яку в превʼю віддаються картинки прямо з GitHub (ще до деплою). */
export const PREVIEW_ASSET_PREFIX = "/api/preview/asset";

/** Чи це картинка, яку в превʼю віддає GitHub: її треба показувати без оптимізації Next (`unoptimized`). */
export function isPreviewAsset(src: string): boolean {
  return src.startsWith(`${PREVIEW_ASSET_PREFIX}/`);
}

/** Той самий формат slug, що в keystatic.config.ts. */
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Чи може власник токена редагувати репозиторій (право push).
 * Так превʼю вмикає лише той, хто має доступ до адмінки, а не будь-хто з GitHub-акаунтом.
 */
export async function canEditRepo(token: string): Promise<boolean> {
  const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
    cache: "no-store",
  });
  if (!res.ok) return false;
  const repo = (await res.json()) as { permissions?: { push?: boolean } };
  return repo.permissions?.push === true;
}
