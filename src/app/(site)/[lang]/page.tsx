import Image from "next/image";
import { Suspense } from "react";
import portrait from "@/assets/portrait.png";
import aboutPhoto from "@/assets/about-photo.webp";
import { Badge } from "@/components/Badge/Badge";
import { Button } from "@/components/Button/Button";
import {
  BranchPair,
  IconCalendar,
  IconClock,
  IconComputer,
  IconFolder,
  IconLayers,
  IconLotus,
  IconMessage,
  IconPackage,
  IconPalette,
  IconPencil,
  IconSparkles,
  IconTarget,
  Rule,
  Star,
} from "./_home/decor";
import { ContactForm } from "./_home/ContactForm";
import { HomeWorks, HomeWorksFallback } from "./_home/HomeWorks";
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { Accent } from "@/i18n/Accent";
import { alternatesFor } from "@/i18n/metadata";
import { getDictionary, getLocale } from "@/i18n/server";
import { HeroReveal } from "@/animations/HeroReveal";
import { PageTransition } from "@/animations/PageTransition";
import { ScrollReveal } from "@/animations/ScrollReveal";

// Іконки до текстів із файлів мов (src/i18n/dictionaries): у тому самому порядку.
const serviceIcons = [<IconComputer key="c" />, <IconPalette key="p" />, <IconSparkles key="s" />, <IconLotus key="l" />];
const stepIcons = [<IconMessage key="m" />, <IconTarget key="t" />, <IconPencil key="p" />, <IconPackage key="k" />];
/** Крок «Design» виділено `sage` з позначкою про AI. */
const HIGHLIGHT_STEP = 2;
/* TODO: замінити [TBD] на строки на екран і проєкт (питання 24 у docs/site-plan.md) в обох файлах мов. */
const termIcons = [<IconClock key="c" />, <IconLayers key="l" />, <IconCalendar key="d" />];
const factIcons = [<IconFolder key="f" />, <IconLayers key="l" />];

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: alternatesFor(await getLocale(), "/") };
}

export default async function Home() {
  // Шапка, футер і спільна обгортка сторінки — у src/app/(site)/[lang]/layout.tsx.
  const locale = await getLocale();
  const t = await getDictionary();
  const { hero, about, process, contacts } = t.home;
  const services = t.home.services.map((service, i) => ({ ...service, icon: serviceIcons[i] }));
  const processSteps = process.steps.map((step, i) => ({ ...step, icon: stepIcons[i], highlight: i === HIGHLIGHT_STEP }));
  const terms = process.terms.map((term, i) => ({ ...term, icon: termIcons[i] }));
  const facts = t.home.facts.map((fact, i) => ({ ...fact, icon: factIcons[i] }));

  return (
      <PageTransition>
        {/* Вміст нижче першого екрана з'являється при скролі (data-reveal, src/animations/ScrollReveal.tsx). */}
        <ScrollReveal>
        {/* ---------- Hero: з'являється по черзі (data-hero, src/animations/HeroReveal.tsx) ---------- */}
        <HeroReveal>
        <section className="mt-section grid items-end gap-8 md:grid-cols-5">
          {/* md:pb-8: коли текст вищий за портрет, кнопки не торкаються смуги послуг. */}
          <div className="flex flex-col self-start md:col-span-3 md:pb-8">
            <p data-hero="label" className="font-script text-script-sm text-accent-ink md:text-script">{hero.greeting}</p>
            <div data-hero="label" className="flex items-center gap-2">
              <Rule width={81} strokeWidth={2} />
              <Star />
              <span className="ml-4 text-lead">{hero.role}</span>
            </div>
            <h1 data-hero="title" className="mt-4 text-display-sm uppercase md:text-display">
              {hero.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p data-hero="text" className="mt-3 text-lead">{hero.text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div data-hero="actions">
                <Button href={localePath(locale, "/work")} size="lg" arrow>
                  {hero.viewWork}
                </Button>
              </div>
              <div data-hero="actions">
                <Button href="#contacts" variant="secondary" size="lg">
                  {hero.workTogether}
                </Button>
              </div>
            </div>
          </div>

          <div className="relative w-full md:col-span-2">
            <div data-hero="photo" className="rounded-t-arch border-2 border-b-0 border-sage px-4 pt-3">
              <div className="rounded-t-arch bg-sage pt-6">
                <div className="overflow-hidden rounded-t-arch">
                  <div data-parallax="">
                    <Image
                      src={portrait}
                      alt={t.common.portraitAlt}
                      priority
                      sizes="(max-width: 768px) 90vw, 40vw"
                      className="aspect-portrait w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div data-hero="extra" className="absolute bottom-4 right-0 lg:-right-6 lg:bottom-8">
              <Badge words={hero.badge} />
            </div>
          </div>
        </section>
        </HeroReveal>

        {/* ---------- Послуги ---------- */}
        <section
          data-reveal="line"
          aria-label={t.home.servicesLabel}
          className="grid gap-8 bg-sage p-8 md:grid-cols-2 lg:flex lg:items-start lg:justify-between"
        >
          {services.map((service, index) => (
            <div key={service.title} className="contents">
              {index > 0 && <span data-reveal="drop" aria-hidden="true" className="hidden self-stretch border-l border-canvas lg:block" />}
              <div data-reveal="item" className="flex flex-col items-center gap-3 text-center">
                <span className="text-line">{service.icon}</span>
                <h2 className="text-heading uppercase text-canvas">{service.title}</h2>
                <p className="text-body text-canvas">{service.text}</p>
              </div>
            </div>
          ))}
        </section>
        {/* Для кого: одне речення під смугою (план, розділ 3, пункт 1). */}
        <p data-reveal="text" className="mx-auto mt-6 max-w-content text-center text-lead">{t.home.audience}</p>

        {/* ---------- Про мене ---------- */}
        <section
          id="about"
          aria-labelledby="about-title"
          className="mt-section grid items-center gap-8 pt-8 md:grid-cols-12"
        >
          {/* Фото в рамці `sage`, як портрет на першому екрані. */}
          <div className="mx-auto w-full max-w-sm md:col-span-5 md:max-w-none xl:col-span-4">
            <div data-reveal="photo" className="rounded-tl-arch rounded-br-arch border-2 border-sage p-3">
              <div className="overflow-hidden rounded-tl-arch rounded-br-arch bg-surface">
                <div data-parallax="">
                  <Image
                    src={aboutPhoto}
                    alt={t.common.portraitAlt}
                    sizes="(max-width: 768px) 90vw, 30vw"
                    className="aspect-portrait w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* isolate: гілочки з -z-10 лягають за текст, але над фоном сторінки. */}
          <div className="relative isolate flex flex-col md:col-span-7 xl:col-span-5">
            {/* Дві гілочки тонкою лінією як ледь помітний фон за текстом (прозорість 20 %), у правому нижньому куті колонки. */}
            <BranchPair className="absolute bottom-0 right-0 -z-10 w-1/2 opacity-20 sm:w-1/3 md:w-2/5 xl:w-1/2" />
            <p data-reveal="text" className="font-script text-script-sm text-accent-ink lg:text-script">{about.script}</p>
            <div data-reveal="mark" className="flex items-center gap-2">
              <Rule width={81} strokeWidth={2} />
              <Star />
              <span className="ml-4 text-caption uppercase">{about.label}</span>
            </div>
            <h2 data-reveal="title" id="about-title" className="mt-4 text-display-sm">
              <Accent text={about.title} />
            </h2>
            <p data-reveal="text" className="mt-3 text-body text-ink-muted">{about.text}</p>
            <p data-reveal="text" className="mt-6 text-caption uppercase text-accent-ink">{about.didLabel}</p>
            <ul className="mt-3 flex flex-col gap-2 text-body">
              {about.did.map((item) => (
                <li key={item} data-reveal="item" className="flex items-start gap-3">
                  <Star className="mt-0.5 size-4" />
                  {item}
                </li>
              ))}
            </ul>
            <div data-reveal="text" className="mt-8">
              <Button href={localePath(locale, "/about")} variant="secondary" arrow>
                {about.more}
              </Button>
            </div>
          </div>

          <dl data-reveal="line" className="flex flex-col divide-y divide-canvas/30 bg-sage p-8 text-canvas md:col-span-12 md:flex-row md:divide-x md:divide-y-0 xl:col-span-3 xl:flex-col xl:divide-x-0 xl:divide-y">
            {facts.map((fact) => (
              <div key={fact.label} data-reveal="item" className="flex items-center gap-4 py-6 first:pt-0 last:pb-0 md:flex-1 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0 xl:px-0 xl:py-6 xl:first:pt-0 xl:last:pb-0">
                <span className="text-line">{fact.icon}</span>
                <div className="flex flex-col-reverse">
                  <dt className="text-body">{fact.label}</dt>
                  <dd className="text-display-sm lining-nums">{fact.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------- Послуги й процес ---------- */}
        <section id="services" aria-labelledby="services-title" className="mt-section pt-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col">
              <p data-reveal="text" className="font-script text-script-sm text-accent-ink md:text-script">{process.script}</p>
              <div data-reveal="mark" className="flex items-center gap-2">
                <Rule width={81} strokeWidth={2} />
                <Star />
                <span className="ml-4 text-caption uppercase">{process.label}</span>
              </div>
              <h2 data-reveal="title" id="services-title" className="mt-4 text-display-sm">
                <Accent text={process.title} />
              </h2>
            </div>
            <p data-reveal="text" className="text-body text-ink-muted md:max-w-xs">{process.text}</p>
          </div>

          <div className="relative mt-8">
            {/* Пунктир, що з'єднує кроки: вертикальний на вузькому екрані, горизонтальний на широкому. */}
            <span data-reveal="drop" aria-hidden="true" className="absolute inset-y-0 left-1/2 border-l border-dashed border-accent lg:hidden" />
            <span data-reveal="line" aria-hidden="true" className="absolute inset-x-section top-12 hidden border-t border-dashed border-accent lg:block" />
            <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  data-reveal="item"
                  className={`flex flex-col items-center rounded-t-arch border px-4 pb-6 pt-8 text-center ${
                    step.highlight ? "border-sage bg-sage text-canvas" : "border-line bg-surface"
                  }`}
                >
                  <span
                    className={`grid size-12 place-items-center rounded-full ${
                      step.highlight ? "bg-canvas text-sage" : "border border-accent bg-canvas text-accent-ink"
                    }`}
                  >
                    {step.icon}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mt-3 text-display-sm lining-nums ${step.highlight ? "" : "text-accent-ink"}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-heading">{step.title}</h3>
                  <p className={`mt-2 text-body ${step.highlight ? "text-surface" : "text-ink-muted"}`}>{step.text}</p>
                  {step.highlight && (
                    <p className="mt-4 inline-flex items-center gap-2 border border-line px-3 py-1 text-caption text-surface">
                      <IconSparkles className="size-4" />
                      {process.aiNote}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <dl data-reveal="line" className="mt-8 grid border-y border-line md:grid-cols-3">
            {terms.map((term, index) => (
              <div
                key={term.title}
                data-reveal="item"
                className={`flex items-start gap-3 p-4 ${index > 0 ? "border-t border-line md:border-t-0 md:border-l" : ""}`}
              >
                <span className="text-accent">{term.icon}</span>
                <div>
                  <dt className="text-heading">{term.title}</dt>
                  <dd className="text-body text-ink-muted">{term.text}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div data-reveal="text" className="mt-8 flex justify-center">
            <Button href="#contacts" size="lg" arrow>
              {process.cta}
            </Button>
          </div>
        </section>

        {/* ---------- Роботи: три кейси з Keystatic і кнопка на /work ---------- */}
        <Suspense fallback={<HomeWorksFallback />}>
          <HomeWorks />
        </Suspense>

        {/* ---------- Заявка ---------- */}
        <section id="contacts" aria-labelledby="contacts-title" className="mt-section pt-8">
          {/* Роздільник: відділяє заявку від кнопки попереднього розділу. */}
          <div aria-hidden="true" className="flex items-center gap-4">
            <span data-reveal="line" className="flex-1 border-t border-line" />
            <Star />
            <span data-reveal="line" className="flex-1 border-t border-line" />
          </div>
          <div className="mt-section grid gap-8 md:grid-cols-12">
            <div className="flex flex-col md:col-span-5">
              <p data-reveal="text" className="font-script text-script-sm text-accent-ink md:text-script">{contacts.script}</p>
              <div data-reveal="mark" className="flex items-center gap-2">
                <Rule width={81} strokeWidth={2} />
                <Star />
                <span className="ml-4 text-caption uppercase">{contacts.label}</span>
              </div>
              <h2 data-reveal="title" id="contacts-title" className="mt-4 text-display-sm">
                <Accent text={contacts.title} />
              </h2>
              <p data-reveal="text" className="mt-3 text-body text-ink-muted">{contacts.text}</p>
            </div>
            <div className="md:col-span-7">
              <ContactForm locale={locale} copy={t.form} />
            </div>
          </div>
        </section>
        </ScrollReveal>
      </PageTransition>
  );
}
