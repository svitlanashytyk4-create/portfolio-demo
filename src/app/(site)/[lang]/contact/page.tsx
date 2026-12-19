import type { Metadata } from "next";
import { PageTransition } from "@/animations/PageTransition";
import { ScrollReveal } from "@/animations/ScrollReveal";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntro } from "@/components/sections/ContactIntro";
import { alternatesFor } from "@/i18n/metadata";
import { getDictionary, getLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getDictionary();
  return {
    title: meta.contact.title + meta.titleSuffix,
    description: meta.contact.description,
    alternates: alternatesFor(await getLocale(), "/contact"),
  };
}

// Сторінка «Контакти». Шапка, футер і обгортка — у src/app/(site)/[lang]/layout.tsx (docs/layout.md).
export default async function ContactPage() {
  const t = await getDictionary();
  return (
    <PageTransition>
      <ScrollReveal>
      <ContactIntro />
      <ContactChannels t={t.contact.channels} newTab={t.common.newTab} />
      <ContactFormSection />
      </ScrollReveal>
    </PageTransition>
  );
}
