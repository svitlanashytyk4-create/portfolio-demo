"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/Button/Button";
import { IconFile, IconLinkedIn, IconMail, IconWhatsApp } from "@/app/(site)/[lang]/_home/decor";
import { CONTACT_EMAIL } from "@/app/(site)/[lang]/_home/contact-validation";
import type { Dictionary } from "@/i18n/dictionaries";

/*
 * Сторінка /contact, секція 2: канали зв'язку.
 * За референсами: картка `surface` з круглими іконками в рамці `sage` і підписами під ними.
 * Під іконками рядок з адресою пошти й невеликою кнопкою «Copy».
 * LinkedIn, WhatsApp і резюме (public/resume-svitlana-shytyk.pdf) відкриваються в новій вкладці.
 *
 * Розкладка: до 768 px іконки сіткою 2×2, від 768 px — чотири в ряд.
 */

type Copy = Dictionary["contact"]["channels"];

function channelsFor(t: Copy): { label: string; href: string; icon: ReactNode; newTab: boolean }[] {
  return [
    { label: t.email, href: `mailto:${CONTACT_EMAIL}`, icon: <IconMail />, newTab: false },
    { label: "WhatsApp", href: "https://wa.me/491754909291", icon: <IconWhatsApp />, newTab: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/svitlana-shytyk-4b85aa236", icon: <IconLinkedIn />, newTab: true },
    { label: t.resume, href: "/resume-svitlana-shytyk.pdf", icon: <IconFile />, newTab: true },
  ];
}

type CopyState = "idle" | "copied" | "failed";

/** `t` — тексти секції мовою сторінки, `newTab` — пояснення «відкривається в новій вкладці». */
export function ContactChannels({ t, newTab }: { t: Copy; newTab: string }) {
  const [copy, setCopy] = useState<CopyState>("idle");
  const channels = channelsFor(t);

  // Через 3 секунди кнопка повертає звичайний текст.
  useEffect(() => {
    if (copy === "idle") return;
    const timer = setTimeout(() => setCopy("idle"), 3000);
    return () => clearTimeout(timer);
  }, [copy]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  return (
    <section
      id="contact-channels"
      aria-labelledby="contact-channels-title"
      data-reveal="item"
      className="mt-8 border border-line bg-surface p-6 md:p-8"
    >
      <h2 data-reveal="title" id="contact-channels-title" className="text-caption uppercase">
        {t.title}
      </h2>

      <ul className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
        {channels.map((channel) => (
          <li key={channel.label} data-reveal="item" className="flex justify-center">
            <a
              href={channel.href}
              {...(channel.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex flex-col items-center gap-3 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <span className="rounded-full border border-sage p-4 text-sage transition-colors group-hover:bg-sage group-hover:text-canvas">
                {channel.icon}
              </span>
              <span className="text-body text-ink underline-offset-4 group-hover:underline">
                {channel.label}
                {channel.newTab && <span className="sr-only"> {newTab}</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div data-reveal="line" className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-line pt-6 text-center">
        <span className="text-body text-ink-muted">{t.copyLabel}</span>
        <span className="text-body text-ink">{CONTACT_EMAIL}</span>
        <Button variant="secondary" onClick={copyEmail}>
          {copy === "copied" ? t.copied : t.copy}
        </Button>
        <p role="status" className="sr-only">
          {copy === "copied" && t.copiedStatus}
          {copy === "failed" && t.failedStatus}
        </p>
      </div>
      {copy === "failed" && (
        <p className="mt-2 text-center text-caption text-danger">{t.failed}</p>
      )}
    </section>
  );
}
