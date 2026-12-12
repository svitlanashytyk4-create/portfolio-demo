import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../../keystatic.config";

/**
 * API адмінки Keystatic. У локальному режимі читає й записує файли кейсів,
 * у GitHub-режимі — вхід через GitHub і коміти в репозиторій.
 *
 * Обробник створюється при першому запиті, а не під час імпорту: у GitHub-режимі
 * Keystatic кидає помилку, якщо немає KEYSTATIC_GITHUB_CLIENT_ID,
 * KEYSTATIC_GITHUB_CLIENT_SECRET і KEYSTATIC_SECRET. Так збірка проходить і без них,
 * а помилка з'явиться лише при відкритті адмінки.
 */
let handlers: ReturnType<typeof makeRouteHandler> | undefined;

function getHandlers() {
  handlers ??= makeRouteHandler({ config });
  return handlers;
}

export function GET(request: Request) {
  return getHandlers().GET(request);
}

export function POST(request: Request) {
  return getHandlers().POST(request);
}
