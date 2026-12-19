import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import React from "react";
import { isPreviewAsset } from "./preview";

/*
 * Текст кейсу з Keystatic (поле «Case text»): заголовки, абзаци, списки, цитати, картинки.
 * Стилі тегів задані тут через класи-нащадки, бо Markdoc видає звичайний HTML.
 */

/** Картинка всередині тексту. Розмір файлу заздалегідь невідомий, тому висота за пропорцією файлу (h-auto). */
function CaseImage({ src, alt, title }: { src: string; alt?: string; title?: string }) {
  return (
    // span: картинка стоїть усередині абзацу. Розкривається й рухається при скролі (ScrollReveal).
    <span data-reveal="photo" className="block overflow-hidden border border-line">
      <span data-parallax="" className="block">
        <Image
          src={src}
          alt={alt ?? ""}
          title={title}
          width={1600}
          height={1200}
          unoptimized={isPreviewAsset(src)}
          sizes="(max-width: 768px) 100vw, 768px"
          className="block h-auto w-full"
        />
      </span>
    </span>
  );
}

const prose = [
  "flex flex-col gap-4 text-body",
  "[&_h2]:mt-8 [&_h2]:text-display-sm [&_h2]:text-ink",
  "[&_h3]:mt-6 [&_h3]:text-heading [&_h3]:text-ink",
  "[&_h4]:mt-4 [&_h4]:text-body [&_h4]:font-semibold",
  "[&_p]:text-ink-muted",
  "[&_strong]:text-ink",
  "[&_a]:text-accent-ink [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:no-underline",
  "[&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6 [&_ul]:text-ink-muted",
  "[&_ol]:flex [&_ol]:list-decimal [&_ol]:flex-col [&_ol]:gap-2 [&_ol]:pl-6 [&_ol]:text-ink-muted",
  "[&_li]:marker:text-accent-ink",
  "[&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-6 [&_blockquote]:text-lead",
  "[&_hr]:my-4 [&_hr]:border-line",
  "[&_code]:bg-surface [&_code]:px-2",
  "[&_table]:w-full [&_th]:border-b [&_th]:border-line [&_th]:p-2 [&_th]:text-left [&_td]:border-b [&_td]:border-line [&_td]:p-2",
].join(" ");

export function CaseContent({ content }: { content: RenderableTreeNode }) {
  return (
    <div data-reveal-prose="" className={prose}>
      {Markdoc.renderers.react(content, React, { components: { CaseImage } })}
    </div>
  );
}
