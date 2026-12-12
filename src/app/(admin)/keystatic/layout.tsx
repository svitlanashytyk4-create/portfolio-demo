import type { Metadata } from "next";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = {
  title: "Admin — Svitlana Design",
  robots: { index: false, follow: false },
};

/**
 * Окремий кореневий layout адмінки: на весь екран, без шапки, футера,
 * шрифтів і фону сайту. Сайт має свій кореневий layout у src/app/(site)/layout.tsx.
 */
export default function KeystaticLayout({ children }: LayoutProps<"/keystatic">) {
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
        {/* Сторінка порожня, але Next має її відрендерити. */}
        {children}
      </body>
    </html>
  );
}
