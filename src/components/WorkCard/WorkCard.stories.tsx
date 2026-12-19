import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "../../assets/work-cover-example.jpg";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи в розділі «Роботи» на головній: обкладинка, назва й короткий опис задачі. Уся картка — одне посилання на сторінку кейсу.

**Параметри (за замовчуванням).** Обов'язкові всі, крім \`unoptimized\`.
- \`title\` — назва роботи.
- \`description\` — короткий опис задачі, одне-два речення.
- \`href\` — адреса сторінки кейсу.
- \`image\` — обкладинка: імпортована з \`src/assets\` або шлях від \`public\`, як його дає Keystatic (\`/images/work/<slug>/cover.jpg\`).
- \`imageAlt\` — що зображено на обкладинці, для скрінрідера.
- \`unoptimized\` (\`false\`) — показати обкладинку як є, без оптимізації Next.js. Потрібне лише в режимі превʼю чернеток, де картинка йде прямо з GitHub; звичайно не став.

**Варіанти.** Один варіант. Картка займає всю ширину своєї колонки; обкладинка завжди \`aspect-cover\` і обрізається по краях, якщо пропорція картинки інша.

**Стани.** Зміни плавні: кольори й контур 200 мс, обкладинка 300 мс.
- Default — заливка \`surface\`, рамка \`line\`, назва \`ink\` (9,67:1), опис \`ink-muted\` (4,77:1).
- Hover — рамка темнішає до \`ink-muted\`, назва плавно підкреслюється, обкладинка трохи наближається всередині рамки.
- Focus (Tab) — те саме, що при наведенні, і контур 2 px \`ink\` з відступом 2 px навколо всієї картки (10,69:1 до \`canvas\`).
- Active (натискання) — рамка \`ink\`, картка ледь стискається (до 99 %).
- «Зменшити рух» у системі — обкладинка не наближається і картка не стискається, кольори змінюються.

**Токени.** Кольори \`surface\`, \`line\`, \`ink\`, \`ink-muted\`; радіус \`rounded-card\` (прямі кути); пропорція \`aspect-cover\`; текст \`text-heading\` (назва), \`text-body\` (опис); відступи \`p-6\`, \`gap-2\` (24 і 8 px).

**Коли використовувати.** Для короткого списку робіт у сітці (розділ «Recent projects» на головній), коли кожна картка веде на окремий кейс. Сторінка /work має власну розкладку великими рядками й цю картку не використовує.
**Коли ні.** Для послуг без посилання (там не потрібна обкладинка й стан наведення) і для великої обкладинки в самому кейсі. Не став кнопку всередину картки: картка вже посилання.

**Як брати в код.**
\`\`\`tsx
import cover from "@/assets/work-cover-example.jpg"; // заміни на справжню обкладинку роботи
import { WorkCard } from "@/components/WorkCard/WorkCard";

<WorkCard
  title="Clinic360"
  description="Сторінка адміністратора медичного сайту: розклад, записи, статистика."
  href="/work/clinic360"
  image={cover}
  imageAlt="Дашборд адміністратора з показниками й графіком"
/>
\`\`\`
`;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    href: { control: "text" },
    imageAlt: { control: "text" },
    image: { control: false },
    unoptimized: { control: "boolean" },
  },
  args: {
    title: "Clinic360",
    description: "Сторінка адміністратора медичного сайту: розклад, записи, статистика завантаженості.",
    href: "#clinic360",
    image: cover,
    imageAlt: "Приклад обкладинки: дашборд з показниками, графіком і таблицею",
  },
  render: (args) => (
    <div className="grid grid-cols-3 gap-6">
      <WorkCard {...args} />
    </div>
  ),
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
