import type { Metadata } from "next";
import { PageTransition } from "@/animations/PageTransition";
import { ScrollReveal } from "@/animations/ScrollReveal";
import { AboutAi } from "@/components/sections/AboutAi";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutProjects } from "@/components/sections/AboutProjects";
import { AboutTools } from "@/components/sections/AboutTools";
import { alternatesFor } from "@/i18n/metadata";
import { getDictionary, getLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getDictionary();
  return {
    title: meta.about.title + meta.titleSuffix,
    description: meta.about.description,
    alternates: alternatesFor(await getLocale(), "/about"),
  };
}

// Сторінка «Про мене». Шапка, футер і обгортка — у src/app/(site)/[lang]/layout.tsx.
export default function AboutPage() {
  return (
    <PageTransition>
      <ScrollReveal>
      <AboutIntro />
      <AboutProjects />
      <AboutTools />
      <AboutAi />
      <AboutCta />
      </ScrollReveal>
    </PageTransition>
  );
}
