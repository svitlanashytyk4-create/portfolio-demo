import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, type Locale } from "./config";
import { dictionaryFor, type Dictionary } from "./dictionaries";

/*
 * Мова й тексти для серверних компонентів. Мова — з адреси (сегмент [lang], його читає next/root-params),
 * тож передавати її пропсами вниз не треба. Клієнтським компонентам тексти передаються пропсами.
 * У серверних діях і обробниках next/root-params недоступний: там dictionaryFor(locale) з ./dictionaries.
 */

/** Мова поточної сторінки. Невідома мова (наприклад /fr) — 404. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!value || !isLocale(value)) notFound();
  return value;
}

/** Тексти сайту мовою поточної сторінки. */
export async function getDictionary(): Promise<Dictionary> {
  return dictionaryFor(await getLocale());
}
