import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="overflow-x-clip">{children}</body>
    </html>
  );
}
