import type { Accented } from "./dictionaries/en";

/** Заголовок з золотим словом: «From learning to <золоте>real projects</золоте>». */
export function Accent({ text }: { text: Accented }) {
  return (
    <>
      {text.start}
      <span className="text-accent-ink">{text.accent}</span>
      {text.end}
    </>
  );
}
