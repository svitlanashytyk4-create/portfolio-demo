import Link from "next/link";
import { Branch, Star } from "./decor";
import { FooterNav } from "./FooterNav";
import { navItemsFor } from "./nav";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";

/**
 * Прямі контакти. Якщо `href` порожній, контакт показується текстом без посилання.
 * Месенджери відкриваються в новій вкладці, пошта — у поштовій програмі.
 */
const contacts: { label: string; href: string }[] = [
  { label: "WhatsApp", href: "https://wa.me/491754909291" },
  { label: "Telegram", href: "https://t.me/SvitlanaShytyk" },
  { label: "Email", href: "mailto:svitlanashytyk4@gmail.com" },
];

const linkClass =
  "text-canvas underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas";

/** Рік для копірайту. Кешується й час від часу оновлюється (а також з кожним деплоєм). */
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  const locale = await getLocale();
  const t = await getDictionary();

  return (
    <footer className="relative mt-section overflow-hidden bg-sage p-8 text-canvas">
      <Branch className="pointer-events-none absolute bottom-16 right-2 hidden h-auto w-20 rotate-45 text-line opacity-60 md:block" />

      <div className="relative grid gap-8 text-center md:grid-cols-3">
        <div data-reveal="item" className="flex flex-col items-center gap-3">
          <Link href={localePath(locale, "/#home")} className={`${linkClass} text-caption uppercase`}>
            {t.header.logo}
          </Link>
          <p className="font-script text-script-sm text-surface">{t.footer.tagline}</p>
          <p className="flex items-center justify-center gap-2 text-body text-surface">
            {t.footer.clients}
            <Star />
          </p>
        </div>

        <FooterNav items={navItemsFor(locale)} ariaLabel={t.footer.navLabel} />

        <div className="flex flex-col items-center gap-2">
          <p data-reveal="text" className="text-caption uppercase text-surface">{t.footer.contactsTitle}</p>
          <ul className="flex flex-col items-center gap-2">
            {contacts.map((contact) => (
              <li key={contact.label} data-reveal="item">
                {contact.href ? (
                  <a
                    href={contact.href}
                    {...(contact.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`${linkClass} text-body`}
                  >
                    {contact.label === "Email" ? t.contact.channels.email : contact.label}
                    {contact.href.startsWith("http") && <span className="sr-only"> {t.common.newTab}</span>}
                  </a>
                ) : (
                  <span className="text-body text-canvas">{contact.label} [TBD]</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div data-reveal="line" className="relative mt-8 flex flex-col gap-4 border-t border-canvas/30 pt-6 md:flex-row md:items-center md:justify-between">
        <p className="text-caption text-surface">© {year} Svitlana Design</p>
        <Link href={localePath(locale, "/#home")} className={`${linkClass} inline-flex items-center gap-2 text-caption uppercase`}>
          <Star />
          {t.footer.backToTop}
        </Link>
      </div>
    </footer>
  );
}
