import { useEffect } from "react";

import { isSupportedLocale, LOCALE_PARAM, persistLocale } from "@shared/lib/i18n";


const useSearchLocalePersistence = (): void => {
    useEffect(() => {
        const searchLocale = new URLSearchParams(window.location.search)
            .get(LOCALE_PARAM)
            ?.toLowerCase();

        if (isSupportedLocale(searchLocale)) {
            persistLocale(searchLocale);
        }
    }, []);
};

export { useSearchLocalePersistence };
