import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Keystatic у GitHub-режимі веде dev-адмінку на 127.0.0.1 (вхід через GitHub і створення GitHub App).
  allowedDevOrigins: ["127.0.0.1"],
  // Сторінка кейсу читає файли кейсів через Keystatic reader; кладемо їх у серверну функцію на Vercel,
  // щоб адреса, якої не було під час збірки, віддала 404, а не помилку.
  outputFileTracingIncludes: {
    "/work/*": ["./src/content/work/**/*"],
  },
  // Storybook збирається в public/storybook. Next не віддає index.html для адреси теки,
  // тому /storybook веде на /storybook/index.html (відносні шляхи Storybook працюють лише звідти).
  redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
