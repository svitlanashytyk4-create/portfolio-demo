export type Language = "en" | "uk";

interface LanguageOption {
  /** Коротка назва на кнопці. */
  short: string;
  /** Повна назва мови її ж мовою: для скрінрідера й підказки. */
  name: string;
  /** Адреса версії сайту цією мовою за замовчуванням (головна). */
  href: string;
  /** Пояснення, чому версія недоступна. Мовою цієї версії. */
  soon: string;
}

const options: Record<Language, LanguageOption> = {
  en: { short: "EN", name: "English", href: "/", soon: "English version coming soon" },
  uk: { short: "UK", name: "Українська", href: "/uk", soon: "Українська версія скоро" },
};

export interface LanguageSwitcherProps {
  /** Мова поточної сторінки. Вона позначена як активна (`aria-current="true"`). */
  current: Language;
  /**
   * Мови, версії якими вже є. Решта показуються вимкненими з поясненням
   * «скоро» й нікуди не ведуть. Поки є лише англійська.
   */
  available?: Language[];
  /**
   * Адреси версій поточної сторінки, наприклад `{ en: "/work", uk: "/uk/work" }`,
   * щоб перемикач вів на ту саму сторінку іншою мовою. Без них — на головну цієї мови.
   */
  hrefs?: Partial<Record<Language, string>>;
  /** Назва перемикача для скрінрідера, мовою сторінки. */
  ariaLabel?: string;
}

const itemBase =
  "text-caption uppercase underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Перемикач мови в шапці: EN / UK. Поточна мова підкреслена `accent`, інша — посилання
 * на її версію. Мова, версії якої ще немає, вимкнена й підписана «скоро».
 */
export function LanguageSwitcher({ current, available = ["en"], hrefs = {}, ariaLabel = "Language" }: LanguageSwitcherProps) {
  const languages = Object.keys(options) as Language[];

  return (
    <nav aria-label={ariaLabel}>
      <ul className="flex items-center gap-2">
        {languages.map((language, index) => {
          const option = options[language];
          const href = hrefs[language] ?? option.href;
          const isCurrent = language === current;
          const isAvailable = available.includes(language);

          return (
            <li key={language} className="flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="text-caption text-line">
                  /
                </span>
              )}
              {isCurrent ? (
                <a
                  href={href}
                  lang={language}
                  aria-current="true"
                  aria-label={option.name}
                  className={`${itemBase} text-ink underline decoration-accent decoration-2`}
                >
                  {option.short}
                </a>
              ) : isAvailable ? (
                <a
                  href={href}
                  lang={language}
                  hrefLang={language}
                  aria-label={option.name}
                  className={`${itemBase} text-ink hover:text-accent-ink`}
                >
                  {option.short}
                </a>
              ) : (
                <span lang={language} title={option.soon} className={`${itemBase} cursor-not-allowed text-ink-muted`}>
                  <span aria-hidden="true">{option.short}</span>
                  <span className="sr-only">
                    {option.name}: {option.soon}
                  </span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
