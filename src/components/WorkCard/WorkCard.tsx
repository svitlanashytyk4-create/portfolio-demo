import Image, { type StaticImageData } from "next/image";

export interface WorkCardProps {
  /** Назва роботи. */
  title: string;
  /** Короткий опис задачі: одне-два речення. */
  description: string;
  /** Адреса сторінки кейсу. Уся картка — одне посилання. */
  href: string;
  /**
   * Обкладинка: імпортована з `src/assets` (`import cover from "@/assets/…"`)
   * або шлях від `public`, як його дає Keystatic (`/images/work/<slug>/cover.jpg`).
   */
  image: StaticImageData | string;
  /** Опис обкладинки для скрінрідера: що на ній зображено. */
  imageAlt: string;
  /**
   * Показати обкладинку як є, без оптимізації Next.js. Потрібне в режимі превʼю чернеток,
   * де картинка йде прямо з GitHub. Звичайно не став.
   */
  unoptimized?: boolean;
}

/**
 * Картка роботи: обкладинка `aspect-cover`, назва й короткий опис.
 * Уся картка — посилання на кейс.
 */
export function WorkCard({ title, description, href, image, imageAlt, unoptimized = false }: WorkCardProps) {
  return (
    <a
      href={href}
      className={
        "group flex flex-col overflow-hidden rounded-card border border-line bg-surface text-ink " +
        "transition duration-200 ease-out hover:border-ink-muted focus-visible:border-ink-muted " +
        "active:border-ink motion-safe:active:scale-99 " +
        "outline-2 outline-offset-2 outline-transparent focus-visible:outline-ink forced-colors:not-focus-visible:outline-none"
      }
    >
      {/* fill: розмір файлу за шляхом невідомий, тому картинка заповнює рамку aspect-cover. */}
      {/* data-reveal і data-parallax діють лише всередині ScrollReveal (на сайті); сама картка нерухома. */}
      <div data-reveal="photo" className="relative aspect-cover w-full overflow-hidden">
        <div data-parallax="" className="absolute inset-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            unoptimized={unoptimized}
            className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 p-6">
        <h3 className="text-heading underline decoration-transparent underline-offset-4 transition-colors duration-200 ease-out group-hover:decoration-ink group-focus-visible:decoration-ink">{title}</h3>
        <p className="text-body text-ink-muted">{description}</p>
      </div>
    </a>
  );
}
