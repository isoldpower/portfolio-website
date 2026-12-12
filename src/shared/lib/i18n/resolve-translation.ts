import { mergeTranslationResources } from "./resources.ts";

import type { Locale } from "./config.ts";
import type { Translation, TranslationOverrides } from "./types.ts";


const resolveTranslation = (locale: Locale, overrides: TranslationOverrides | undefined): Translation => {
    return mergeTranslationResources(overrides ?? {})[locale].translation;
};

const formatMessage = (template: string, values: Record<string, string>): string => {
    return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (placeholder, key: string) => {
        return values[key] ?? placeholder;
    });
};

export { formatMessage, resolveTranslation };
