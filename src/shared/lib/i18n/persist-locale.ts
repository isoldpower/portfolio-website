import { createClientOnlyFn } from "@tanstack/react-start";

import { serializeLocaleCookie } from "./locale-cookie.ts";

import type { Locale } from "./config.ts";


const persistLocale = createClientOnlyFn((locale: Locale) => {
    document.cookie = serializeLocaleCookie(locale);
});

export { persistLocale };
