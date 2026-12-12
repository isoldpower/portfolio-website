import { useEffect, useState } from "react";
import { I18nextProvider } from "react-i18next";

import { persistLocale } from "@shared/lib/i18n";

import { createInternationalizationInstance } from "./create-instance.ts";

import type { InternationalizationProviderProps } from "./types.ts";
import type { FC } from "react";


const InternationalizationProvider: FC<InternationalizationProviderProps> = ({
    children,
    locale,
    resources
}) => {
    const [ instance ] = useState(() => {
        return createInternationalizationInstance(locale, resources);
    });

    useEffect(() => {
        persistLocale(locale);

        if (instance.language !== locale) {
            void instance.changeLanguage(locale);
        }
    }, [ instance, locale ]);

    return (
        <I18nextProvider i18n={instance}>
            {children}
        </I18nextProvider>
    );
};

export { InternationalizationProvider };
