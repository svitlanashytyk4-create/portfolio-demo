import type { Locale } from "../config";
import en, { type Dictionary } from "./en";
import uk from "./uk";

export type { Accented, Dictionary } from "./en";

/** Тексти сайту вказаною мовою. Без звернення до адреси: годиться й для серверних дій, і для клієнта. */
export function dictionaryFor(locale: Locale): Dictionary {
  return locale === "uk" ? uk : en;
}
