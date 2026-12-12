import { NextResponse, type NextRequest } from "next/server";

/*
 * Адреси мов. Сторінки сайту лежать у src/app/(site)/[lang]/, тобто для Next.js їхні адреси —
 * /en/… і /uk/…. Відвідувачі ж бачать англійську версію без префікса:
 * - /uk, /uk/… — українська, проходить як є;
 * - /en, /en/… — переадресація на ту саму адресу без префікса (щоб не було двох копій сторінки);
 * - решта (/, /work, /about…) — непомітно переписується на /en/….
 * Адмінку, API, Storybook, службові файли Next і файли з public (з крапкою в назві) proxy не чіпає.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/uk" || pathname.startsWith("/uk/")) return NextResponse.next();

  // Картинку-прев'ю Next сам називає /en/opengraph-image-…: її не переадресовуємо.
  if ((pathname === "/en" || pathname.startsWith("/en/")) && !pathname.includes("opengraph-image")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (pathname.startsWith("/en/")) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|keystatic|storybook|_next|_vercel|.*\\..*).*)"],
};
