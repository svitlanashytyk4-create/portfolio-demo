import Image from "next/image";
import aboutPhoto from "@/assets/about-photo.webp";
import { BranchPair, IconFolder, IconLayers, Rule, Star } from "@/app/(site)/[lang]/_home/decor";
import { HeroReveal } from "@/animations/HeroReveal";
import { Accent } from "@/i18n/Accent";
import { getDictionary } from "@/i18n/server";


/*
 * Сторінка /about, перша секція: хто я, навчання, чесно про досвід і факти.
 * Тексти за планом (docs/site-plan.md: розділ 3, пункт 2; розділ 1).
 *
 * Розкладка: до 768 px текст, фото й факти одне під одним;
 * від 768 px текст (7 колонок із 12) і фото (5 колонок) поруч, факти рядком під ними.
 */

const factIcons = [<IconFolder key="f" />, <IconLayers key="l" />];

export async function AboutIntro() {
  const t = await getDictionary();
  const { intro } = t.about;
  // Факти ті самі, що на головній.
  const facts = t.home.facts.map((fact, i) => ({ ...fact, icon: factIcons[i] }));
  // Перший екран з'являється по черзі (data-hero, src/animations/HeroReveal.tsx).
  return (
    <HeroReveal>
    <section aria-labelledby="about-page-title" className="mt-section grid items-center gap-8 md:grid-cols-12">
      {/* isolate: гілочки з -z-10 лягають за текст, але над фоном сторінки. */}
      <div className="relative isolate flex flex-col md:col-span-7">
        {/* Дві гілочки тонкою лінією як ледь помітний фон за текстом (прозорість 20 %), у правому нижньому куті колонки. */}
        <BranchPair className="absolute bottom-0 right-0 -z-10 w-1/2 opacity-20 sm:w-1/3 md:w-2/5" />
        <p data-hero="label" className="font-script text-script-sm text-accent-ink lg:text-script">{intro.script}</p>
        <div data-hero="label" className="flex items-center gap-2">
          <Rule width={81} strokeWidth={2} />
          <Star />
          <span className="ml-4 text-caption uppercase">{intro.label}</span>
        </div>
        <h1 data-hero="title" id="about-page-title" className="mt-4 text-display-sm md:text-display">
          <Accent text={intro.title} />
        </h1>
        <p data-hero="text" className="mt-3 text-lead">{intro.lead}</p>
        <p data-hero="text" className="mt-6 text-body text-ink-muted">{intro.text}</p>
      </div>

      {/* Фото в рамці `sage`, як у розділі «Про мене» на головній. */}
      <div className="md:col-span-5">
        <div data-hero="photo" className="rounded-tl-arch rounded-br-arch border-2 border-sage p-3">
          <div className="overflow-hidden rounded-tl-arch rounded-br-arch bg-surface">
            <div data-parallax="">
              <Image
                src={aboutPhoto}
                alt={t.common.portraitAlt}
                priority
                sizes="(max-width: 768px) 90vw, 40vw"
                className="aspect-portrait w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      <dl data-hero="extra" className="flex flex-col divide-y divide-canvas/30 bg-sage p-8 text-canvas md:col-span-12 md:flex-row md:divide-x md:divide-y-0">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="flex items-center gap-4 py-6 first:pt-0 last:pb-0 md:flex-1 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0"
          >
            <span className="text-line">{fact.icon}</span>
            <div className="flex flex-col-reverse">
              <dt className="text-body">{fact.label}</dt>
              <dd className="text-display-sm lining-nums">{fact.value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
    </HeroReveal>
  );
}
