import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE } from "./config.ts";

import type { Locale } from "./config.ts";


const serializeLocaleCookie = (locale: Locale): string => {
    return `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=${String(LOCALE_COOKIE_MAX_AGE)}; SameSite=Lax`;
};

export { serializeLocaleCookie };
