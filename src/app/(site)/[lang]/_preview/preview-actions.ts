"use server";

import { draftMode, headers } from "next/headers";
import { redirect } from "next/navigation";
import { isPublishedWork } from "../work/_data/works";

/**
 * «Вийти з превʼю»: вимикає Draft Mode і лишає людину на тій самій сторінці.
 * Якщо це сторінка чернетки (без превʼю вона 404), повертає на список робіт /work.
 */
export async function exitPreview() {
  (await draftMode()).disable();

  const referer = (await headers()).get("referer");
  let path = "/";
  if (referer) {
    const url = new URL(referer);
    // Лише шлях: на чужий сайт не переадресовуємо.
    if (url.pathname.startsWith("/") && !url.pathname.startsWith("//")) path = url.pathname;
  }

  const caseMatch = path.match(/^(\/uk)?\/work\/([^/]+)$/);
  if (caseMatch && !(await isPublishedWork(decodeURIComponent(caseMatch[2])))) path = `${caseMatch[1] ?? ""}/work`;

  redirect(path);
}
