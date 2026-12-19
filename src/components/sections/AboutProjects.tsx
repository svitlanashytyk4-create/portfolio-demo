import { Rule, Star } from "@/app/(site)/[lang]/_home/decor";
import { Accent } from "@/i18n/Accent";
import { getDictionary } from "@/i18n/server";


/*
 * Сторінка /about, друга секція: над чим я працювала і що саме робила сама.
 * Тексти за планом (розділ 3, пункт 4; розділ 4 «Як говорити про роботи»; відповіді 2, 3, 11, 13, 19).
 * Кожна робота позначена як навчальна чи особиста. Назву бізнесу з редизайну не згадуємо (розділ 4).
 * Картки без посилань: докладні кейси — на сторінці /work.
 *
 * Розкладка: до 1024 px картки одна під одною, від 1024 px — три в ряд.
 */

export async function AboutProjects() {
  const { projects } = (await getDictionary()).about;
  return (
    <section aria-labelledby="about-projects-title" className="mt-section">
      <div data-reveal="mark" className="flex items-center gap-2">
        <Rule width={81} strokeWidth={2} />
        <Star />
        <span className="ml-4 text-caption uppercase">{projects.label}</span>
      </div>
      <h2 data-reveal="title" id="about-projects-title" className="mt-4 text-display-sm">
        <Accent text={projects.title} />
      </h2>
      <p data-reveal="text" className="mt-3 text-body text-ink-muted">{projects.text}</p>

      <ul className="mt-8 grid gap-6 lg:grid-cols-3">
        {projects.items.map((project) => (
          <li key={project.title} data-reveal="item" className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6">
            <p className="text-caption uppercase text-accent-ink">{project.label}</p>
            <h3 className="text-heading">{project.title}</h3>
            <p className="text-body text-ink-muted">{project.text}</p>
            <p className="mt-3 text-caption uppercase">{projects.didLabel}</p>
            <ul className="flex flex-col gap-2 text-body">
              {project.mine.map((item) => (
                <li key={item} data-reveal="item" className="flex items-center gap-3">
                  <Star className="size-4" />
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
