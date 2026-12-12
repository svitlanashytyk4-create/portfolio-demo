import type { Metadata } from "next";
import { AboutAi } from "@/components/sections/AboutAi";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutProjects } from "@/components/sections/AboutProjects";

export const metadata: Metadata = {
  title: "About me — Svitlana, UI designer",
  description:
    "Svitlana, UI/UX designer at the start of her career: studied at GoIT, learning and personal projects, and how she uses AI.",
};

// Сторінка «Про мене». Шапка, футер і обгортка — у src/app/(site)/layout.tsx.
export default function AboutPage() {
  return (
    <main>
      <AboutIntro />
      <AboutProjects />
      <AboutAi />
      <AboutCta />
    </main>
  );
}
