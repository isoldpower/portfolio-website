import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

import { isSupportedLocale, LOCALE_COOKIE } from "@shared/lib/i18n";

import type { Locale } from "@shared/lib/i18n";


const readLocaleCookie = createIsomorphicFn()
    .server((): Locale | null => {
        const cookieLocale = getCookie(LOCALE_COOKIE);

        return isSupportedLocale(cookieLocale) ? cookieLocale : null;
    })
    .client((): Locale | null => {
        return null;
    });

export { readLocaleCookie };
