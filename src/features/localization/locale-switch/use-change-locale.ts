import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";

import type { Locale } from "@shared/lib/i18n";


type UseChangeLocaleReturn = (locale: Locale) => Promise<void>;

const useChangeLocale = (): UseChangeLocaleReturn => {
    const navigate = useNavigate();

    return useCallback(async (locale: Locale) => {
        await navigate({
            to: ".",
            search: (previous) => ({ ...previous, lang: locale }),
            hash: (previous) => previous ?? "",
            resetScroll: false,
            hashScrollIntoView: false,
        });
    }, [navigate]);
};

export { useChangeLocale };
export type { UseChangeLocaleReturn };
