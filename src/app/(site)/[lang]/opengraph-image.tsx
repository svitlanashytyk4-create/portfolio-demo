import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { isLocale } from "@/i18n/config";
import { dictionaryFor } from "@/i18n/dictionaries";

/*
 * Картинка-прев'ю сайту для месенджерів і соцмереж (план, розділ 7).
 * Tailwind тут не працює, тому кольори вписані значеннями токенів з @theme у globals.css:
 * canvas #f5f0e9, ink #30382f, ink-muted #5e6656, accent-ink #86673f, sage #68705e.
 * Текст — мовою сторінки (meta.ogImage у файлах мов); alt нижче англійський, бо задається один на файл.
 */

export const alt = "Svitlana, UI/UX designer: interfaces for websites and web products";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = dictionaryFor(isLocale(lang) ? lang : "en").meta.ogImage;
  const portrait = await readFile(join(process.cwd(), "src/assets/portrait.png"));
  const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f5f0e9", padding: 64 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, paddingRight: 48 }}>
          <div style={{ fontSize: 28, color: "#86673f", letterSpacing: 4, textTransform: "uppercase" }}>
            Svitlana Design
          </div>
          <div style={{ fontSize: 76, color: "#30382f", lineHeight: 1.1, marginTop: 24 }}>{t.heading}</div>
          <div style={{ fontSize: 32, color: "#5e6656", lineHeight: 1.3, marginTop: 28 }}>
            {t.text}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 380,
            height: 502,
            background: "#68705e",
            borderTopLeftRadius: 190,
            borderTopRightRadius: 190,
            overflow: "hidden",
            alignItems: "flex-end",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse підтримує лише звичайний img */}
          <img src={portraitSrc} width={380} height={502} alt="" style={{ objectFit: "cover" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
