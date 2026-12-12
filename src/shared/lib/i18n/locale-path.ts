import { FALLBACK_LOCALE, isSupportedLocale, LOCALE_PARAM, SUPPORTED_LOCALES } from "./config.ts";

import type { Locale } from "./config.ts";


const PREFIXED_LOCALES = SUPPORTED_LOCALES.filter((locale) => {
    return locale !== FALLBACK_LOCALE;
});

const readPathLocale = (pathname: string): Locale | null => {
    const [, firstSegment] = pathname.split("/");
    const candidate = firstSegment?.toLowerCase();

    return isSupportedLocale(candidate) && PREFIXED_LOCALES.includes(candidate) ? candidate : null;
};

const stripPathLocale = (pathname: string, locale: Locale): string => {
    const rest = pathname.slice(locale.length + 1);

    return rest.startsWith("/") ? rest : `/${rest}`;
};

const localizePath = (pathname: string, locale: Locale): string => {
    if (locale === FALLBACK_LOCALE) {
        return pathname;
    }

    return pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
};

const stripFallbackPrefix = (pathname: string): string | null => {
    const [, firstSegment] = pathname.split("/");
    if (firstSegment?.toLowerCase() !== FALLBACK_LOCALE) {
        return null;
    }

    return stripPathLocale(pathname, FALLBACK_LOCALE);
};

const readSearchLocale = (search: unknown): Locale => {
    const value = (search as Record<string, unknown> | undefined)?.[LOCALE_PARAM];

    return typeof value === "string" && isSupportedLocale(value) ? value : FALLBACK_LOCALE;
};

export { localizePath, readPathLocale, readSearchLocale, stripFallbackPrefix, stripPathLocale };
