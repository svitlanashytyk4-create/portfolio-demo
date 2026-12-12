import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LanguageSwitcher } from "./LanguageSwitcher";

const description = `
Перемикач мови в шапці сайту: EN / UK. Сайт за замовчуванням англійською (адреси без префікса), українська версія — на \`/uk\`.

**Параметри (за замовчуванням).**
- \`current\` — мова поточної сторінки: \`en\` | \`uk\` (обов'язковий).
- \`available\` — мови, версії якими вже є (\`["en"]\`). Решта показуються вимкненими.
- \`hrefs\` — адреса для кожної мови, щоб перемикач вів на ту саму сторінку іншою мовою (\`{ en: "/work", uk: "/uk/work" }\`). Без неї — на головну цієї мови (\`/\`, \`/uk\`).
- \`ariaLabel\` — назва блоку для скрінрідера мовою сторінки (\`Language\`; на сайті українською — «Мова»).

**Стани пункту.**
- Поточна мова — текст \`ink\` (10,69:1 до \`canvas\`) з підкресленням \`accent\` 2 px, як активний пункт меню; \`aria-current="true"\`.
- Інша доступна мова — посилання на її версію, текст \`ink\`; hover — \`accent-ink\` (4,60:1); \`hreflang\` і \`lang\` цієї мови.
- Недоступна мова — текст \`ink-muted\` (5,28:1), курсор «заборонено», не посилання й не у фокусі. Підказка при наведенні й текст для скрінрідера мовою цієї версії: «Українська версія скоро».
- Focus (Tab) — контур 2 px \`ink\` з відступом 2 px.

Роздільник «/» кольору \`line\`, прихований від скрінрідера. Кожен пункт має повну назву мови її ж мовою («English», «Українська»).

**Токени.** Кольори \`ink\`, \`ink-muted\`, \`accent\`, \`accent-ink\`, \`line\`; текст \`text-caption\`; відступи \`gap-2\` (8 px).

**Коли використовувати.** Один раз у шапці кожної сторінки, поруч із меню.
**Коли ні.** Не став на фон \`sage\`.

На сайті перемикач вставляє \`src/app/(site)/[lang]/_home/HeaderLanguage.tsx\`: обидві мови доступні, \`hrefs\` рахуються з адреси поточної сторінки.

**Як брати в код.**
\`\`\`tsx
import { LanguageSwitcher } from "@/components/LanguageSwitcher/LanguageSwitcher";

<LanguageSwitcher current="en" />
<LanguageSwitcher
  current="uk"
  available={["en", "uk"]}
  hrefs={{ en: "/work", uk: "/uk/work" }}
  ariaLabel="Мова"
/>
\`\`\`
`;

const meta = {
  title: "Components/LanguageSwitcher",
  component: LanguageSwitcher,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    current: { control: "inline-radio", options: ["en", "uk"] },
    available: { control: "check", options: ["en", "uk"] },
    hrefs: { control: "object" },
    ariaLabel: { control: "text" },
  },
  args: {
    current: "en",
    available: ["en"],
  },
} satisfies Meta<typeof LanguageSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Зараз на сайті: англійська активна, української версії ще немає. */
export const UkrainianSoon: Story = {};

/** Коли з'явиться українська версія: обидві мови доступні. */
export const BothAvailable: Story = {
  args: { available: ["en", "uk"] },
};

/** Сторінка українською. */
export const UkrainianPage: Story = {
  args: { current: "uk", available: ["en", "uk"] },
};
