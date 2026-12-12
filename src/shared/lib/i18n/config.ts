import type { Locale } from "./types.ts";


const SUPPORTED_LOCALES = [ "en", "ru" ] as const;

const FALLBACK_LOCALE: Locale = "en";

const LOCALE_PARAM = "lang";

const isSupportedLocale = (value: string | undefined | null): value is Locale => {
    return SUPPORTED_LOCALES.includes(value as Locale);
};

export {
    FALLBACK_LOCALE,
    isSupportedLocale,
    LOCALE_PARAM,
    SUPPORTED_LOCALES
};
export type { Locale };
