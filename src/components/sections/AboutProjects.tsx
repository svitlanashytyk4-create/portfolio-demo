import { Rule, Star } from "@/app/(site)/_home/decor";

/*
 * Сторінка /about, друга секція: над чим я працювала і що саме робила сама.
 * Тексти за планом (розділ 3, пункт 4; розділ 4 «Як говорити про роботи»; відповіді 2, 3, 11, 13, 19).
 * Кожна робота позначена як навчальна чи особиста. Назву бізнесу з редизайну не згадуємо (розділ 4).
 * Кейсів ще немає, тому картки без посилань.
 *
 * Розкладка: до 1024 px картки одна під одною, від 1024 px — три в ряд.
 */

const projects = [
  {
    label: "Learning team project",
    title: "Clinic360",
    text: "A medical website with three personas. The team designed the site; I designed the admin page end to end.",
    mine: [
      "Tables, a dashboard and charts",
      "Schedule, appointments and workload at a glance",
      "Patient card with visits, payments and next appointments",
    ],
  },
  {
    label: "Learning redesign, not commissioned",
    title: "Children's centre website",
    text: "A redesign of a small business website that lacked photos and a consistent visual system.",
    mine: ["A consistent colour system", "More expressive typography", "A clearer page structure"],
  },
  {
    label: "Personal project",
    title: "My own website",
    text: "A site I designed and built together with a developer to find my own clients.",
    mine: ["Design and visual direction", "Colours and typography", "Page structure and block ideas"],
  },
];

export function AboutProjects() {
  return (
    <section aria-labelledby="about-projects-title" className="mt-section">
      <div className="flex items-center gap-2">
        <Rule width={81} strokeWidth={2} />
        <Star />
        <span className="ml-4 text-caption uppercase">Experience</span>
      </div>
      <h2 id="about-projects-title" className="mt-4 text-display-sm">
        What I&apos;ve <span className="text-accent-ink">worked on</span>
      </h2>
      <p className="mt-3 text-body text-ink-muted">
        Three learning and personal projects. Detailed case studies are coming soon.
      </p>

      <ul className="mt-8 grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.title} className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6">
            <p className="text-caption uppercase text-accent-ink">{project.label}</p>
            <h3 className="text-heading">{project.title}</h3>
            <p className="text-body text-ink-muted">{project.text}</p>
            <p className="mt-3 text-caption uppercase">What I did</p>
            <ul className="flex flex-col gap-2 text-body">
              {project.mine.map((item) => (
                <li key={item} className="flex items-center gap-3">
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
