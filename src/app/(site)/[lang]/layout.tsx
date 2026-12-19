import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CursorStar } from "@/animations/CursorStar";
import { ScrollReveal } from "@/animations/ScrollReveal";
import { Star } from "./_home/decor";
import { Footer } from "./_home/Footer";
import { HeaderLanguage } from "./_home/HeaderLanguage";
import { HeaderNav } from "./_home/HeaderNav";
import { PreviewBanner } from "./_preview/PreviewBanner";
import { navItemsFor } from "./_home/nav";
import { isLocale, localePath, locales, ogLocales } from "@/i18n/config";
import { dictionaryFor } from "@/i18n/dictionaries";
import { getDictionary, getLocale } from "@/i18n/server";
import { fontVariables } from "../../fonts";
import "../../globals.css";

/** Обидві мовні версії генеруються під час збірки: /en/… (на сайті без префікса) і /uk/…. */
export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Заголовок, опис і прев'ю для пошуку й месенджерів (план, розділ 7) мовою сторінки. Картинка: opengraph-image.tsx. */
export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = dictionaryFor(lang);
  return {
    metadataBase: new URL("https://portfolio-demo-khaki-seven.vercel.app"),
    title: meta.siteTitle,
    description: meta.siteDescription,
    openGraph: {
      type: "website",
      title: meta.siteTitle,
      description: meta.siteDescription,
      siteName: meta.siteName,
      locale: ogLocales[lang],
    },
    twitter: { card: "summary_large_image" },
  };
}

/**
 * Спільне для всіх сторінок обох мов: обгортка (ширина контенту й поля), шапка з меню
 * й перемикачем мови, футер. Сторінки їх не повторюють. Опис: docs/layout.md.
 */
export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  if (!isLocale((await params).lang)) notFound();
  const locale = await getLocale();
  const t = await getDictionary();

  return (
    <html lang={locale} className={fontVariables}>
      <body className="overflow-x-clip">
        {/* Без JavaScript усе одразу видно: до анімації вміст ховають стилі в globals.css (HeroReveal, ScrollReveal). */}
        <noscript>
          <style>{"[data-hero],[data-reveal]{visibility:visible!important;animation:none!important}"}</style>
        </noscript>
        <div id="home" className="mx-auto max-w-content px-4 md:px-8">
          {/* ---------- Шапка ---------- */}
          <header className="relative flex items-center justify-between gap-3 pt-8 md:gap-6">
            {/* mr-auto: на вузькому екрані меню й перемикач мови стоять праворуч разом. */}
            <Link
              href={localePath(locale, "/#home")}
              className="mr-auto whitespace-nowrap text-caption uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {t.header.logo}
            </Link>
            <span aria-hidden="true" className="hidden flex-1 border-t border-accent lg:block" />
            <HeaderNav
              items={navItemsFor(locale)}
              ariaLabel={t.header.navLabel}
              menuLabel={t.header.menu}
              closeLabel={t.header.close}
            />
            <span aria-hidden="true" className="hidden flex-1 border-t border-accent lg:block" />
            <HeaderLanguage current={locale} ariaLabel={t.header.languageLabel} />
            <Star className="hidden lg:block" />
          </header>

          {children}

          <ScrollReveal>
            <Footer />
          </ScrollReveal>
        </div>

        {/* Плашка режиму превʼю чернеток; поза превʼю нічого не показує. */}
        <Suspense fallback={null}>
          <PreviewBanner />
        </Suspense>

        {/* Зірочка, що пливе за курсором миші. */}
        <CursorStar />
      </body>
    </html>
  );
}
