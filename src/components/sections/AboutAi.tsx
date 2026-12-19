import { IconSparkles, Rule, Star } from "@/app/(site)/[lang]/_home/decor";
import { Accent } from "@/i18n/Accent";
import { getDictionary } from "@/i18n/server";


/*
 * Сторінка /about, четверта секція: як я працюю з AI.
 * Тексти за планом (розділ 1: AI як інструмент; відповідь 5: ідеї блоків, сторінок і кольорів, сайт без коду).
 *
 * Розкладка: до 768 px дві колонки одна під одною, від 768 px — поруч.
 */

export async function AboutAi() {
  const { ai } = (await getDictionary()).about;
  return (
    <section aria-labelledby="about-ai-title" className="mt-section">
      <div data-reveal="mark" className="flex items-center gap-2">
        <Rule width={81} strokeWidth={2} />
        <Star />
        <span className="ml-4 text-caption uppercase">{ai.label}</span>
      </div>
      <h2 data-reveal="title" id="about-ai-title" className="mt-4 text-display-sm">
        <Accent text={ai.title} />
      </h2>
      <p data-reveal="text" className="mt-3 text-body text-ink-muted">{ai.text}</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div data-reveal="item" className="flex flex-col gap-4 bg-sage p-8 text-canvas">
          <div className="flex items-center gap-3">
            <IconSparkles />
            <h3 className="text-heading">{ai.helpsTitle}</h3>
          </div>
          <ul className="flex flex-col gap-2 text-body">
            {ai.helps.map((item) => (
              <li key={item} data-reveal="item">{item}</li>
            ))}
          </ul>
        </div>
        <div data-reveal="item" className="flex flex-col gap-4 border border-line bg-surface p-8">
          <div className="flex items-center gap-3">
            <Star />
            <h3 className="text-heading">{ai.decideTitle}</h3>
          </div>
          <ul className="flex flex-col gap-2 text-body">
            {ai.decide.map((item) => (
              <li key={item} data-reveal="item">{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
