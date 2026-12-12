import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher/LanguageSwitcher";
import { Star } from "./_home/decor";
import { Footer } from "./_home/Footer";
import { HeaderNav } from "./_home/HeaderNav";
import { PreviewBanner } from "./_preview/PreviewBanner";
import { fontVariables } from "../fonts";
import "../globals.css";

const description =
  "Svitlana, UI/UX designer: interfaces for websites and web products, including admin panels and dashboards.";

/** Заголовок, опис і прев'ю для пошуку й месенджерів (план, розділ 7). Картинка: opengraph-image.tsx. */
export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-demo-khaki-seven.vercel.app"),
  title: "Svitlana — UI designer",
  description,
  openGraph: {
    type: "website",
    title: "Svitlana — UI designer",
    description,
    siteName: "Svitlana Design",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

/**
 * Спільне для всіх сторінок: обгортка (ширина контенту й поля), шапка з меню
 * й перемикачем мови, футер. Сторінки їх не повторюють. Опис: docs/layout.md.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="overflow-x-clip">
        <div id="home" className="mx-auto max-w-content px-4 md:px-8">
          {/* ---------- Шапка ---------- */}
          <header className="relative flex items-center justify-between gap-6 pt-8">
            {/* mr-auto: на вузькому екрані меню й перемикач мови стоять праворуч разом. */}
            <Link
              href="/#home"
              className="mr-auto whitespace-nowrap text-caption uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Svitlana Design
            </Link>
            <span aria-hidden="true" className="hidden flex-1 border-t border-accent lg:block" />
            <HeaderNav />
            <span aria-hidden="true" className="hidden flex-1 border-t border-accent lg:block" />
            <LanguageSwitcher current="en" />
            <Star className="hidden lg:block" />
          </header>

          {children}

          <Footer />
        </div>

        {/* Плашка режиму превʼю чернеток; поза превʼю нічого не показує. */}
        <Suspense fallback={null}>
          <PreviewBanner />
        </Suspense>
      </body>
    </html>
  );
}
