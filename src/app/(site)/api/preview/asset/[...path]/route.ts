import { cookies, draftMode } from "next/headers";
import { GITHUB_REPO, GITHUB_TOKEN_COOKIE } from "../../../../[lang]/work/_data/preview";

/*
 * Картинки кейсів у превʼю: /api/preview/asset/images/work/<slug>/<файл>.
 * Віддає файл public/images/… прямо з гілки main на GitHub, тож картинка, щойно завантажена
 * в адмінці, видна ще до деплою. Працює лише в режимі превʼю й лише з токеном входу в адмінку.
 */

const TYPES: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  svg: "image/svg+xml",
  webp: "image/webp",
};

export async function GET(_request: Request, { params }: RouteContext<"/api/preview/asset/[...path]">) {
  const { path } = await params;
  const type = TYPES[path.at(-1)?.split(".").pop()?.toLowerCase() ?? ""];
  // Лише картинки з public/images і без «..» у шляху.
  if (path[0] !== "images" || path.some((part) => part === ".." || part === "") || !type) {
    return new Response("Not found", { status: 404 });
  }

  const token = (await cookies()).get(GITHUB_TOKEN_COOKIE)?.value;
  if (!(await draftMode()).isEnabled || !token) {
    return new Response("Not found", { status: 404 });
  }

  const filePath = ["public", ...path].map(encodeURIComponent).join("/");
  const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${filePath}?ref=main`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.raw+json" },
    cache: "no-store",
  });
  if (!res.ok || !res.body) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(res.body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, no-store",
      // SVG із репозиторію не повинен виконувати скрипти на сайті.
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  });
}
