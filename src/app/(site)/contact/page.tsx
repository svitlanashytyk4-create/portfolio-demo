import type { Metadata } from "next";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntro } from "@/components/sections/ContactIntro";

export const metadata: Metadata = {
  title: "Contacts — Svitlana, UI designer",
  description: "Tell Svitlana about your project or just say hi. Replies within one business day.",
};

// Сторінка «Контакти». Шапка, футер і обгортка — у src/app/(site)/layout.tsx (docs/layout.md).
export default function ContactPage() {
  return (
    <main>
      <ContactIntro />
      <ContactChannels />
      <ContactFormSection />
    </main>
  );
}
