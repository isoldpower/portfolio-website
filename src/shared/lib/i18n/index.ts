export { createLocaleRewrite } from "./locale-rewrite.ts";
export { formatMessage, resolveTranslation } from "./resolve-translation.ts";
export { localizePath, readPathLocale, readSearchLocale, stripPathLocale } from "./locale-path.ts";
export { TRANSLATION_RESOURCES, mergeTranslationResources } from "./resources.ts";
export {
    FALLBACK_LOCALE,
    isSupportedLocale,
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
