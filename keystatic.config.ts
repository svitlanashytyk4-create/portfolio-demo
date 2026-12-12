import { collection, config, fields } from "@keystatic/core";

/**
 * Keystatic — адмінка для кейсів (адреса /keystatic).
 * На живому сайті (продакшн-збірка) — GitHub-режим: збереження одразу комітяться в main
 * репозиторію svitlanashytyk4-create/portfolio-demo, після коміту Vercel передеплоює сайт.
 * Локально (npm run dev) — локальний режим: зміни пишуться у файли проєкту.
 * GitHub-режим локально: NEXT_PUBLIC_KEYSTATIC_GITHUB=1 при запуску dev
 * (потрібно, щоб створити GitHub App з екрана налаштування Keystatic).
 * Кейси: src/content/work/<slug>.mdoc. Картинки: public/images/work/<slug>/
 * (теку з slug Keystatic додає сам).
 */

const workImages = {
  directory: "public/images/work",
  publicPath: "/images/work/",
} as const;

// Змінні читаються саме так (process.env.NAME), щоб Next підставив їх і в браузерний код.
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGitHub
    ? {
        kind: "github",
        repo: { owner: "svitlanashytyk4-create", name: "portfolio-demo" },
      }
    : { kind: "local" },
  locale: "en-US",
  ui: {
    brand: { name: "Svitlana Design" },
  },
  collections: {
    work: collection({
      label: "Work",
      path: "src/content/work/*",
      slugField: "slug",
      format: { contentField: "content" },
      // Документ по центру, решта полів — збоку.
      entryLayout: "content",
      columns: ["order", "draft"],
      // Кнопка превʼю в редакторі кейсу: вмикає режим превʼю й відкриває кейс на сайті, навіть чернетку.
      previewUrl: "/api/preview/start?slug={slug}",
      schema: {
        title: fields.text({
          label: "Title",
          description: "The case name. Shown on the card and as the page heading.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address (slug)",
          description:
            "The last part of the page link: /work/your-text. Use only lowercase English letters, numbers and hyphens, e.g. food-delivery-redesign.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
              message:
                "Use only lowercase English letters (a–z), numbers and single hyphens between words. No spaces, no capitals, no other symbols.",
            },
          },
        }),
        role: fields.text({
          label: "Role",
          description: "What you did in the project, e.g. Product designer.",
        }),
        year: fields.integer({
          label: "Year",
          description: "When the project was done, e.g. 2026.",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        order: fields.integer({
          label: "Order",
          description:
            "The case's place in the list of works: 1 comes first. Give every case a different number.",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(
          fields.text({
            label: "Tag",
            validation: { isRequired: true },
          }),
          {
            label: "Tags",
            description: "Platform and industry, one tag per item, e.g. Mobile, E-commerce. Shown on the card.",
            itemLabel: (props) => props.value || "New tag",
          },
        ),
        summary: fields.text({
          label: "Short description",
          description:
            "One or two sentences about the result. Shown on the card and in search results, e.g. Cut checkout from five steps to three.",
          multiline: true,
          validation: { isRequired: true, length: { max: 200 } },
        }),
        cover: fields.image({
          label: "Cover image",
          description: "The picture on the work card.",
          ...workImages,
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Cover description (alt text)",
          description:
            "Describe what the cover shows, for screen readers and in case the picture doesn't load, e.g. Cart screen in a delivery app.",
          validation: { isRequired: true },
        }),
        content: fields.markdoc({
          label: "Case text",
          description: "Task, process, solution, result. Add pictures between paragraphs.",
          options: { image: workImages },
        }),
        // Українська версія кейсу для /uk/work/<slug>. Порожнє поле — на українській сторінці буде англійський текст.
        // Текст кейсу українською зберігається окремим файлом: src/content/work/<slug>/uk/content.mdoc.
        uk: fields.object(
          {
            title: fields.text({
              label: "Title (Ukrainian)",
              description: "Назва кейсу українською, наприклад «Clinic360 — адмінпанель медичного центру».",
            }),
            role: fields.text({ label: "Role (Ukrainian)", description: "Роль українською, наприклад UI/UX-дизайнерка." }),
            tags: fields.array(fields.text({ label: "Tag", validation: { isRequired: true } }), {
              label: "Tags (Ukrainian)",
              description: "Теги українською, у тому самому порядку, що й англійські.",
              itemLabel: (props) => props.value || "New tag",
            }),
            summary: fields.text({
              label: "Short description (Ukrainian)",
              description: "Одне-два речення українською. Показується на картці й у пошуку.",
              multiline: true,
              validation: { length: { max: 200 } },
            }),
            coverAlt: fields.text({
              label: "Cover description (Ukrainian)",
              description: "Що на обкладинці, українською: для скрінрідера.",
            }),
            content: fields.markdoc({
              label: "Case text (Ukrainian)",
              description: "Текст кейсу українською. Картинки можна брати ті самі.",
              options: { image: workImages },
            }),
          },
          {
            label: "Ukrainian version",
            description: "Тексти для української версії сайту. Що не заповнено — показується англійською.",
          },
        ),
        draft: fields.checkbox({
          label: "Draft",
          description: "While this is ticked, the case is hidden on the site.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Sharing image",
          description:
            "What people see in messengers and social networks when you share the link. Best size: 1200 × 630 px.",
          ...workImages,
        }),
      },
    }),
  },
});
