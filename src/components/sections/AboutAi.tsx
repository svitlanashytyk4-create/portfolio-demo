import { IconSparkles, Rule, Star } from "@/app/(site)/_home/decor";

/*
 * Сторінка /about, третя секція: як я працюю з AI.
 * Тексти за планом (розділ 1: AI як інструмент; відповідь 5: ідеї блоків, сторінок і кольорів).
 *
 * Розкладка: до 768 px дві колонки одна під одною, від 768 px — поруч.
 */

const aiHelps = ["Ideas for page blocks", "Page layout variants", "Colour palette options"];
const iDecide = ["Structure and user flow", "The final visual design", "Every detail that goes to developers"];

export function AboutAi() {
  return (
    <section aria-labelledby="about-ai-title" className="mt-section">
      <div className="flex items-center gap-2">
        <Rule width={81} strokeWidth={2} />
        <Star />
        <span className="ml-4 text-caption uppercase">AI in my process</span>
      </div>
      <h2 id="about-ai-title" className="mt-4 text-display-sm">
        AI suggests, <span className="text-accent-ink">I decide</span>
      </h2>
      <p className="mt-3 text-body text-ink-muted">
        AI helps me explore options faster. The decisions and the final design are mine.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-4 bg-sage p-8 text-canvas">
          <div className="flex items-center gap-3">
            <IconSparkles />
            <h3 className="text-heading">AI helps me with</h3>
          </div>
          <ul className="flex flex-col gap-2 text-body">
            {aiHelps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4 border border-line bg-surface p-8">
          <div className="flex items-center gap-3">
            <Star />
            <h3 className="text-heading">I decide on</h3>
          </div>
          <ul className="flex flex-col gap-2 text-body">
            {iDecide.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
