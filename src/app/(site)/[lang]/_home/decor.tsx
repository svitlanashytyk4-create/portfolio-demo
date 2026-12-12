/*
 * Декоративна графіка першого екрана: зірочка, лінії, іконки послуг.
 * Кольори задаються класами токенів через currentColor, hex у файлах немає.
 */

import type { ReactNode } from "react";

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" className={`shrink-0 text-accent ${className}`}>
      <path d="M10 0L12.1708 7.82918L20 10L12.1708 12.1708L10 20L7.82918 12.1708L0 10L7.82918 7.82918L10 0Z" fill="currentColor" />
    </svg>
  );
}

/** Тонка горизонтальна лінія фіксованої довжини. */
export function Rule({ width, strokeWidth = 1 }: { width: number; strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" width={width} height={strokeWidth} viewBox={`0 0 ${width} ${strokeWidth}`} className="shrink-0 text-accent">
      <rect width={width} height={strokeWidth} fill="currentColor" />
    </svg>
  );
}

export function IconComputer() {
  return (
    <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path
        d="M1.33333 28V25.3333H30.6667V28H1.33333ZM5.33333 24C4.6 24 3.97244 23.7391 3.45067 23.2173C2.92889 22.6956 2.66756 22.0676 2.66667 21.3333V6.66667C2.66667 5.93333 2.928 5.30578 3.45067 4.784C3.97333 4.26222 4.60089 4.00089 5.33333 4H26.6667C27.4 4 28.028 4.26133 28.5507 4.784C29.0733 5.30667 29.3342 5.93422 29.3333 6.66667V21.3333C29.3333 22.0667 29.0724 22.6947 28.5507 23.2173C28.0289 23.74 27.4009 24.0009 26.6667 24H5.33333ZM5.33333 21.3333H26.6667V6.66667H5.33333V21.3333Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconPalette() {
  return (
    <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path
        d="M16 2.66667C23.3627 2.66667 29.3333 7.97067 29.3333 14.5187C29.3316 16.4827 28.5505 18.3658 27.1615 19.7545C25.7726 21.1432 23.8894 21.9239 21.9253 21.9253H19.304C18.0747 21.9253 17.0813 22.9187 17.0813 24.148C17.0813 24.7107 17.304 25.2293 17.644 25.6147C18 26.0147 18.2227 26.5333 18.2227 27.1107C18.2227 28.3413 17.2 29.3333 16 29.3333C8.63733 29.3333 2.66667 23.3627 2.66667 16C2.66667 8.63733 8.63733 2.66667 16 2.66667ZM14.4147 24.148C14.4141 23.5058 14.5402 22.8697 14.7858 22.2763C15.0313 21.6829 15.3914 21.1437 15.8455 20.6895C16.2997 20.2354 16.8389 19.8753 17.4323 19.6298C18.0257 19.3842 18.6618 19.2581 19.304 19.2587H21.9253C23.1819 19.2573 24.3867 18.7576 25.2755 17.8693C26.1643 16.9811 26.6645 15.7766 26.6667 14.52C26.6667 9.51867 21.9573 5.33333 16 5.33333C13.2474 5.33082 10.6005 6.39248 8.6125 8.29634C6.62455 10.2002 5.44954 12.7988 5.33314 15.5489C5.21675 18.299 6.16798 20.9877 7.98795 23.0527C9.80793 25.1177 12.3557 26.3993 15.0987 26.6293C14.6523 25.879 14.4161 25.0211 14.4147 24.148ZM10 16C9.46957 16 8.96086 15.7893 8.58579 15.4142C8.21071 15.0391 8 14.5304 8 14C8 13.4696 8.21071 12.9609 8.58579 12.5858C8.96086 12.2107 9.46957 12 10 12C10.5304 12 11.0391 12.2107 11.4142 12.5858C11.7893 12.9609 12 13.4696 12 14C12 14.5304 11.7893 15.0391 11.4142 15.4142C11.0391 15.7893 10.5304 16 10 16ZM22 16C21.4696 16 20.9609 15.7893 20.5858 15.4142C20.2107 15.0391 20 14.5304 20 14C20 13.4696 20.2107 12.9609 20.5858 12.5858C20.9609 12.2107 21.4696 12 22 12C22.5304 12 23.0391 12.2107 23.4142 12.5858C23.7893 12.9609 24 13.4696 24 14C24 14.5304 23.7893 15.0391 23.4142 15.4142C23.0391 15.7893 22.5304 16 22 16ZM16 12C15.4696 12 14.9609 11.7893 14.5858 11.4142C14.2107 11.0391 14 10.5304 14 10C14 9.46957 14.2107 8.96086 14.5858 8.58579C14.9609 8.21071 15.4696 8 16 8C16.5304 8 17.0391 8.21071 17.4142 8.58579C17.7893 8.96086 18 9.46957 18 10C18 10.5304 17.7893 11.0391 17.4142 11.4142C17.0391 11.7893 16.5304 12 16 12Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconSparkles({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" className={className}>
      <path
        d="M16.245 16.4319L13.525 9.36063C13.4842 9.25451 13.4122 9.16325 13.3184 9.09889C13.2247 9.03452 13.1137 9.00007 13 9.00007C12.8863 9.00007 12.7753 9.03452 12.6816 9.09889C12.5878 9.16325 12.5158 9.25451 12.475 9.36063L9.755 16.4319C9.72675 16.5053 9.68339 16.5721 9.62773 16.6277C9.57207 16.6834 9.50535 16.7267 9.43188 16.755L2.36063 19.475C2.25451 19.5158 2.16325 19.5878 2.09889 19.6816C2.03452 19.7753 2.00007 19.8863 2.00007 20C2.00007 20.1137 2.03452 20.2247 2.09889 20.3184C2.16325 20.4122 2.25451 20.4842 2.36063 20.525L9.43188 23.245C9.50535 23.2733 9.57207 23.3166 9.62773 23.3723C9.68339 23.4279 9.72675 23.4947 9.755 23.5681L12.475 30.6394C12.5158 30.7455 12.5878 30.8367 12.6816 30.9011C12.7753 30.9655 12.8863 30.9999 13 30.9999C13.1137 30.9999 13.2247 30.9655 13.3184 30.9011C13.4122 30.8367 13.4842 30.7455 13.525 30.6394L16.245 23.5681C16.2733 23.4947 16.3166 23.4279 16.3723 23.3723C16.4279 23.3166 16.4947 23.2733 16.5681 23.245L23.6394 20.525C23.7455 20.4842 23.8367 20.4122 23.9011 20.3184C23.9655 20.2247 23.9999 20.1137 23.9999 20C23.9999 19.8863 23.9655 19.7753 23.9011 19.6816C23.8367 19.5878 23.7455 19.5158 23.6394 19.475L16.5681 16.755C16.4947 16.7267 16.4279 16.6834 16.3723 16.6277C16.3166 16.5721 16.2733 16.5053 16.245 16.4319ZM6.75 4.25L5.5 1L4.25 4.25L1 5.5L4.25 6.75L5.5 10L6.75 6.75L10 5.5L6.75 4.25ZM26.6669 7.33313L25 3L23.3331 7.33313L19 9L23.3331 10.6669L25 15L26.6669 10.6669L31 9L26.6669 7.33313Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconLotus() {
  return (
    <svg aria-hidden="true" width="32" height="32" viewBox="-1.8 -3.5 32 32" fill="none">
      <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.2083 0.875C17.875 4.20833 18.875 8.20833 18.875 11.875C18.875 15.875 16.5417 18.875 14.2083 20.2083C11.875 18.875 9.54167 15.875 9.54167 11.875C9.54167 8.20833 10.5417 4.20833 14.2083 0.875Z" />
        <path d="M12.2083 19.875C6.875 19.2083 3.54167 14.5417 3.54167 6.875C6.20834 7.875 8.20834 9.20833 9.675 10.875M16.2083 19.875C21.5417 19.2083 24.875 14.5417 24.875 6.875C22.2083 7.875 20.2083 9.20833 18.7417 10.875" />
        <path d="M8.875 20.2083C4.875 20.2083 1.875 18.5417 0.875002 14.875C2.20834 14.5417 3.54167 14.5417 4.875 14.875M19.5417 20.2083C23.5417 20.2083 26.5417 18.5417 27.5417 14.875C26.2083 14.5417 24.875 14.5417 23.5417 14.875" />
        <path d="M6.20834 24.2083H22.2083" />
      </g>
    </svg>
  );
}

/* ---------- Розділ «Про мене» ---------- */

/** Гілка з листям (лінія й заливка currentColor). Колір задавай класом, наприклад text-sage. */
export function Branch({ className = "" }: { className?: string }) {
  const leaves = [
    { cx: 46, cy: 204, angle: -40 },
    { cx: 76, cy: 178, angle: 40 },
    { cx: 46, cy: 146, angle: -38 },
    { cx: 80, cy: 118, angle: 38 },
    { cx: 52, cy: 88, angle: -34 },
    { cx: 84, cy: 60, angle: 34 },
    { cx: 70, cy: 22, angle: 4 },
  ];
  return (
    <svg aria-hidden="true" width="120" height="240" viewBox="0 0 120 240" fill="none" className={className}>
      <path d="M60 238C57 184 62 124 70 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {leaves.map(({ cx, cy, angle }) => (
        <ellipse
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          rx="8"
          ry="20"
          transform={`rotate(${angle} ${cx} ${cy})`}
          fill="currentColor"
          fillOpacity="0.85"
        />
      ))}
    </svg>
  );
}

function FactIcon({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" className="shrink-0">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

export function IconFolder() {
  return (
    <FactIcon>
      <path d="M3 8a2 2 0 0 1 2-2h7l3 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </FactIcon>
  );
}

export function IconLayers() {
  return (
    <FactIcon>
      <rect x="3" y="10" width="18" height="18" />
      <path d="M10 10V4h19v18h-8" />
    </FactIcon>
  );
}

/* ---------- Розділ «Послуги й процес» ---------- */

export function IconMessage() {
  return (
    <FactIcon>
      <path d="M4 6h24v16H13l-6 5v-5H4z" />
      <path d="M10 12h12M10 16h8" />
    </FactIcon>
  );
}

export function IconTarget() {
  return (
    <FactIcon>
      <circle cx="16" cy="16" r="12" />
      <circle cx="16" cy="16" r="7" />
      <circle cx="16" cy="16" r="2" />
    </FactIcon>
  );
}

export function IconPencil() {
  return (
    <FactIcon>
      <path d="M21 5l6 6L12 26H6v-6z" />
      <path d="M18 8l6 6" />
    </FactIcon>
  );
}

export function IconPackage() {
  return (
    <FactIcon>
      <path d="M16 3l12 6v14l-12 6-12-6V9z" />
      <path d="M4 9l12 6 12-6M16 15v14" />
    </FactIcon>
  );
}

export function IconClock() {
  return (
    <FactIcon>
      <circle cx="16" cy="16" r="12" />
      <path d="M16 9v7l5 3" />
    </FactIcon>
  );
}

export function IconCalendar() {
  return (
    <FactIcon>
      <rect x="4" y="6" width="24" height="22" />
      <path d="M4 12h24M10 3v6M22 3v6" />
    </FactIcon>
  );
}


/* ---------- Сторінка «Контакти»: іконки каналів ---------- */

export function IconMail() {
  return (
    <FactIcon>
      <rect x="3" y="7" width="26" height="18" />
      <path d="M3 8l13 10 13-10" />
    </FactIcon>
  );
}

export function IconWhatsApp() {
  return (
    <FactIcon>
      <path d="M16 4a12 12 0 0 0-10.4 18L4 28l6.2-1.6A12 12 0 1 0 16 4z" />
      <path d="M12 11c0 5 4 9 9 9l1.5-2.5-3-1.5-1.5 1.5c-1.5-.5-3-2-3.5-3.5l1.5-1.5-1.5-3z" />
    </FactIcon>
  );
}

export function IconLinkedIn() {
  return (
    <FactIcon>
      <rect x="4" y="4" width="24" height="24" />
      <path d="M10 14v8M10 10v.5M15 22v-8M15 17.5c0-2 1.5-3.5 3.5-3.5S22 15.5 22 17.5V22" />
    </FactIcon>
  );
}

export function IconFile() {
  return (
    <FactIcon>
      <path d="M8 3h11l6 6v20H8z" />
      <path d="M19 3v6h6M12 16h9M12 20h9M12 24h5" />
    </FactIcon>
  );
}

/**
 * Гілочка-графіка тонкою лінією: вигнуте стебло й контурні листки з прожилками, без заливки.
 * Легша за `Branch`; колір задавай класом (наприклад text-sage). Без анімації.
 */
export function BranchLine({ className = "" }: { className?: string }) {
  // Листок: загострений контур від основи (0,0) до кінчика (0,-34) і прожилка посередині.
  const leaf = "M0 0C9 -9 9 -25 0 -34C-9 -25 -9 -9 0 0Z";
  const vein = "M0 -3L0 -30";
  const leaves = [
    { x: 68, y: 262, angle: -55 },
    { x: 69, y: 236, angle: 52 },
    { x: 69, y: 206, angle: -50 },
    { x: 71, y: 178, angle: 48 },
    { x: 72, y: 148, angle: -46 },
    { x: 74, y: 120, angle: 44 },
    { x: 75, y: 92, angle: -40 },
    { x: 77, y: 66, angle: 38 },
    { x: 78, y: 42, angle: -30 },
    { x: 80, y: 24, angle: 8 },
  ];
  return (
    <svg aria-hidden="true" width="150" height="300" viewBox="0 0 150 300" fill="none" className={className}>
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M66 296C62 236 70 150 80 24" />
        {leaves.map(({ x, y, angle }) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <path d={leaf} />
            <path d={vein} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/**
 * Дві гілочки `BranchLine` разом, як маленький букетик: висока ліворуч і нижча віддзеркалена
 * праворуч, стебла сходяться внизу. Колір `sage`, без анімації.
 * Ширину й місце задавай через className, зокрема `relative` або `absolute` (друга гілочка позиціюється від обгортки).
 */
export function BranchPair({ className = "relative" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <BranchLine className="h-auto w-2/3 -rotate-12 text-sage" />
      <BranchLine className="absolute bottom-0 left-1/3 h-auto w-1/2 -scale-x-100 rotate-12 text-sage" />
    </div>
  );
}
