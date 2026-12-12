import Image from "next/image";
import aboutPhoto from "@/assets/about-photo.webp";
import { BranchPair, IconFolder, IconLayers, Rule, Star } from "@/app/(site)/_home/decor";

/*
 * Сторінка /about, перша секція: хто я, навчання, чесно про досвід і факти.
 * Тексти за планом (docs/site-plan.md: розділ 3, пункт 2; розділ 1).
 *
 * Розкладка: до 768 px текст, фото й факти одне під одним;
 * від 768 px текст (7 колонок із 12) і фото (5 колонок) поруч, факти рядком під ними.
 */

const facts = [
  { icon: <IconFolder />, value: "3", label: "learning and personal projects" },
  { icon: <IconLayers />, value: "2", label: "projects at a time, max" },
];

export function AboutIntro() {
  return (
    <section aria-labelledby="about-page-title" className="mt-section grid items-center gap-8 md:grid-cols-12">
      {/* isolate: гілочки з -z-10 лягають за текст, але над фоном сторінки. */}
      <div className="relative isolate flex flex-col md:col-span-7">
        {/* Дві гілочки тонкою лінією як ледь помітний фон за текстом (прозорість 20 %), у правому нижньому куті колонки. */}
        <BranchPair className="absolute bottom-0 right-0 -z-10 w-1/2 opacity-20 sm:w-1/3 md:w-2/5" />
        <p className="font-script text-script-sm text-accent-ink lg:text-script">Nice to meet you</p>
        <div className="flex items-center gap-2">
          <Rule width={81} strokeWidth={2} />
          <Star />
          <span className="ml-4 text-caption uppercase">About me</span>
        </div>
        <h1 id="about-page-title" className="mt-4 text-display-sm md:text-display">
          I&apos;m <span className="text-accent-ink">Svitlana</span>
        </h1>
        <p className="mt-3 text-lead">
          A UI/UX designer at the start of my career. I design interfaces for websites and web products, including
          admin panels and dashboards.
        </p>
        <p className="mt-6 text-body text-ink-muted">
          I studied UI/UX design at GoIT. My work so far is learning and personal projects: I don&apos;t have
          commercial experience yet, and I&apos;d rather say that upfront. Below is what I worked on and what exactly I
          did myself.
        </p>
      </div>

      {/* Фото в рамці `sage`, як у розділі «Про мене» на головній. */}
      <div className="md:col-span-5">
        <div className="rounded-tl-arch rounded-br-arch border-2 border-sage p-3">
          <div className="overflow-hidden rounded-tl-arch rounded-br-arch bg-surface">
            <Image
              src={aboutPhoto}
              alt="Svitlana, UI/UX designer"
              priority
              sizes="(max-width: 768px) 90vw, 40vw"
              className="aspect-portrait w-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      <dl className="flex flex-col divide-y divide-canvas/30 bg-sage p-8 text-canvas md:col-span-12 md:flex-row md:divide-x md:divide-y-0">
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
  );
}
