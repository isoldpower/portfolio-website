export { createLocaleRewrite } from "./locale-rewrite.ts";
export { persistLocale } from "./persist-locale.ts";
export { formatMessage, resolveTranslation } from "./resolve-translation.ts";
export { serializeLocaleCookie } from "./locale-cookie.ts";
export { localizePath, readPathLocale, readSearchLocale, stripFallbackPrefix, stripPathLocale } from "./locale-path.ts";
export { TRANSLATION_RESOURCES, mergeTranslationResources } from "./resources.ts";
export {
    FALLBACK_LOCALE,
    isSupportedLocale,
    LOCALE_COOKIE,
    LOCALE_COOKIE_MAX_AGE,
    LOCALE_PARAM,
    SUPPORTED_LOCALES
} from "./config.ts";

export type { Locale } from "./config.ts";
export type {
    LocalizedValue,
    Translation,
    TranslationOverrides,
    TranslationPatch,
    TranslationResources,
    TranslationShape
} from "./types.ts";
