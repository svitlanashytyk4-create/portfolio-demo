import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "./Badge";

const description = `
Кругла плашка зі словами в колонку, тонкими золотими лініями між ними й зірочкою. На головній вона лежить краєм на портреті.

**Параметри (за замовчуванням).**
- \`words\` — слова в колонку (\`["Design", "Creativity", "Strategy"]\`).
- \`animated\` — анімація появи й погойдування та обертання зірочки (\`true\`).
- \`className\` — класи позиціонування ззовні, наприклад \`absolute bottom-8 right-0\` (немає).

**Варіанти.** Один варіант. На телефоні й планшеті (до 1024 px) плашка зменшена до 75 % (124 px замість 165) від правого нижнього кута — перевір через Viewport у тулбарі.

**Стани.**
- Заливка \`line\`, суцільна: фон чи фото крізь неї не просвічують. Рамка 1 px \`accent\`, слова \`ink\`, лінії й зірочка \`accent\`.
- Анімація (\`animated\`): \`animate-emerge\` — випливає знизу з прозорості за 1 с, потім м'яко погойдується; зірочка — \`animate-spin-slow\`. Обидві з \`motion-safe:\`: якщо людина вимкнула анімацію в системі, плашка стоїть.
- Інтерактивних станів немає: плашка декоративна, прихована від скрінрідера (\`aria-hidden\`), не у фокусі.

**Контраст.** Текст \`ink\` на заливці \`line\` — 7,48:1 на будь-якому фоні, зокрема на фото.

**Токени.** Кольори \`line\` (заливка), \`accent\`, \`ink\`; текст \`text-caption\` великими літерами; відступ \`gap-2\` (8 px); анімація \`animate-emerge\`, \`animate-spin-slow\`.

**Коли використовувати.** Як акцент на портреті чи великій картинці першого екрана, один раз на сторінці.
**Коли ні.** Для важливої інформації (скрінрідер її не прочитає), для кнопок і посилань, і поверх обличчя на портреті.

**Як брати в код.**
\`\`\`tsx
import { Badge } from "@/components/Badge/Badge";

<div className="relative">
  {/* портрет */}
  <Badge className="absolute bottom-4 right-0 lg:-right-6 lg:bottom-8" />
</div>
\`\`\`
`;

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    words: { control: "object" },
    animated: { control: "boolean" },
    className: { control: false },
  },
  args: {
    words: ["Design", "Creativity", "Strategy"],
    animated: true,
  },
  // Два фони поруч показують, що плашка однаково читається на темному й світлому.
  render: (args) => (
    <div className="grid grid-cols-2">
      <div className="flex justify-center bg-sage p-8">
        <Badge {...args} />
      </div>
      <div className="flex justify-center bg-canvas p-8">
        <Badge {...args} />
      </div>
    </div>
  ),
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
