import { isSupportedLocale, LOCALE_PARAM } from "./config.ts";
import { localizePath, readPathLocale, stripPathLocale } from "./locale-path.ts";

import type { LocationRewrite } from "@tanstack/react-router";


const createLocaleRewrite = (): LocationRewrite => {
    return {
        input: ({ url }) => {
            const pathLocale = readPathLocale(url.pathname);

            if (!pathLocale) {
                return undefined;
            }

            const internalUrl = new URL(url.href);
            internalUrl.pathname = stripPathLocale(url.pathname, pathLocale);
            internalUrl.searchParams.set(LOCALE_PARAM, pathLocale);
            return internalUrl;
        },
        output: ({ url }) => {
            const searchLocale = url.searchParams.get(LOCALE_PARAM);

            if (searchLocale === null) {
                return undefined;
            }

            const publicUrl = new URL(url.href);
            publicUrl.searchParams.delete(LOCALE_PARAM);

            if (isSupportedLocale(searchLocale)) {
                publicUrl.pathname = localizePath(url.pathname, searchLocale);
            }

            return publicUrl;
        },
    };
};

export { createLocaleRewrite };
