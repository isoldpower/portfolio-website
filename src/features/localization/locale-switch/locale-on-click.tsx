import { useCallback } from "react";

import { cn } from "@shared/lib/utilities";

import { useActiveLocale } from "./use-active-locale.ts";
import { useChangeLocale } from "./use-change-locale.ts";

import type { Locale } from "@shared/lib/i18n";
import type { ButtonHTMLAttributes, FC } from "react";


interface LocaleOnClickProps extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "type" | "aria-pressed" | "lang"
> {
    locale: Locale;
}

const LocaleOnClick: FC<LocaleOnClickProps> = ({
    locale,
    className,
    children,
    ...props
}) => {
    const activeLocale = useActiveLocale();
    const changeLocale = useChangeLocale();
    const isActive = activeLocale === locale;

    const handleLocaleSelect = useCallback(() => {
        void changeLocale(locale);
    }, [changeLocale, locale]);

    return (
        <button
            type="button"
            lang={locale}
            aria-pressed={isActive}
            onClick={handleLocaleSelect}
            className={cn(
                "underline-offset-4 decoration-2",
                isActive && "font-bold underline",
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};

export { LocaleOnClick };
