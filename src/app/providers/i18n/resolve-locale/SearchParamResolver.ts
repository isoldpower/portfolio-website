import { isSupportedLocale, LOCALE_PARAM } from "@shared/lib/i18n";
import { createServerOnlyFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";

import type { Locale } from "@shared/lib/i18n";
import type { IsomorphicI18nResolver } from "./model.ts";


class SearchParamResolver implements IsomorphicI18nResolver {
    public readonly resolveServer = createServerOnlyFn((): Locale | null => {
        return this.pickLocale(getRequestUrl().searchParams);
    });

    public readonly resolveClient = (): Locale | null => {
        return this.pickLocale(new URLSearchParams(window.location.search));
    };

    private readonly pickLocale = (searchParams: URLSearchParams): Locale | null => {
        const searchLocale = searchParams.get(LOCALE_PARAM)?.toLowerCase();

        return isSupportedLocale(searchLocale) ? searchLocale : null;
    };
}

export { SearchParamResolver };
