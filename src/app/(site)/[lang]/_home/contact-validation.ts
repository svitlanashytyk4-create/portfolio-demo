import type { Dictionary } from "@/i18n/dictionaries";

/*
 * Перевірки форми заявки. Спільні для браузера (до надсилання) і серверної
 * функції (sendContactRequest), щоб правила й тексти не розходились.
 */

export const MESSAGE_MAX_LENGTH = 1000;

/** Назва поля-пастки для ботів. Нейтральна, щоб браузер не автозаповнював її. */
export const HONEYPOT_FIELD = "topic_ref";

export type ContactField = "name" | "email" | "message";
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

/** Публічна пошта: показуємо в повідомленні про збій. Заявки приходять на CONTACT_TO_EMAIL з .env. */
export const CONTACT_EMAIL = "svitlanashytyk4@gmail.com";

export interface ContactState {
  /** `error` — помилки в полях; `failed` — поля правильні, але лист не надіслався. */
  status: "idle" | "error" | "failed" | "success";
  /** Введені значення: повертаються з сервера, щоб поля не очищались після помилки. */
  values: ContactValues;
  errors: ContactErrors;
}

/** Тексти форми мовою сторінки: розділ `form` у src/i18n/dictionaries (en.ts, uk.ts). */
export type ContactCopy = Dictionary["form"];

/** Підставляє найбільшу довжину повідомлення замість {max}. */
export function withMax(text: string): string {
  return text.replace("{max}", String(MESSAGE_MAX_LENGTH));
}

export const emptyValues: ContactValues = { name: "", email: "", message: "" };

/** Порядок полів: у такому ж порядку йдуть помилки у зведенні. */
export const contactFields: ContactField[] = ["name", "email", "message"];

const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Перевіряє значення; тексти помилок — з `copy` (мовою сторінки). Пробіли на початку й у кінці не враховуються. */
export function validateContact(values: ContactValues, copy: ContactCopy): ContactErrors {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = copy.nameEmpty;

  if (!email) errors.email = copy.emailEmpty;
  else if (!EMAIL_FORMAT.test(email)) errors.email = copy.emailFormat;

  if (!message) errors.message = copy.messageEmpty;
  else if (message.length > MESSAGE_MAX_LENGTH) errors.message = withMax(copy.messageTooLong);

  return errors;
}

export function hasErrors(errors: ContactErrors): boolean {
  return contactFields.some((field) => errors[field]);
}
