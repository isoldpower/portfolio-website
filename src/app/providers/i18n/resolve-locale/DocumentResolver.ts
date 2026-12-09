import { isSupportedLocale } from "@shared/lib/i18n";

import type { Locale } from "@shared/lib/i18n";
import type { IsomorphicI18nResolver } from "./model.ts";


class DocumentResolver implements IsomorphicI18nResolver {
    public readonly resolveServer = (): Locale | null => {
        return null;
    };

    public readonly resolveClient = (): Locale | null => {
        const documentLocale = document.documentElement.lang;

        return isSupportedLocale(documentLocale) ? documentLocale : null;
    };
}

export { DocumentResolver };
