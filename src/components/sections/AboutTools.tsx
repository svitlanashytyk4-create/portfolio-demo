import { Rule, Star } from "@/app/(site)/[lang]/_home/decor";
import { Accent } from "@/i18n/Accent";
import { getDictionary } from "@/i18n/server";

/*
 * Сторінка /about, секція «Інструменти»: з чим я працюю і для чого.
 * Figma, Illustrator і Google Analytics — з резюме; Claude Code — ним зроблено цей сайт.
 *
 * Розкладка: до 1024 px заголовок над списком, від 1024 px — ліворуч від нього.
 * Рядок списку: до 768 px опис під назвою, від 768 px — поруч.
 */

export async function AboutTools() {
  const { tools } = (await getDictionary()).about;
  return (
    <section aria-labelledby="about-tools-title" className="mt-section grid gap-8 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-5">
        <div data-reveal="mark" className="flex items-center gap-2">
          <Rule width={81} strokeWidth={2} />
          <Star />
          <span className="ml-4 text-caption uppercase">{tools.label}</span>
        </div>
        <h2 data-reveal="title" id="about-tools-title" className="mt-4 text-display-sm">
          <Accent text={tools.title} />
        </h2>
      </div>

      <ul className="lg:col-span-7">
        {tools.items.map((tool) => (
          <li key={tool.name} data-reveal="item" className="grid gap-2 border-t border-line py-4 last:border-b md:grid-cols-2 md:items-baseline md:gap-6">
            <h3 className="text-heading">{tool.name}</h3>
            <p className="text-body text-ink-muted">{tool.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
