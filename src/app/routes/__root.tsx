import { createRootRouteWithContext, redirect, retainSearchParams } from "@tanstack/react-router";
import { readLocaleCookie } from "@app/providers/i18n";
import { RootLayout } from "@app/root-layout.tsx";
import mainCss from "@app/style/globals.css?url";
import { resolveChoiceRequirement } from "@features/analytics/visitor-region";
import { loadTranslationOverrides } from "@features/localization/translation-overrides";
import { FALLBACK_LOCALE, isSupportedLocale, LOCALE_PARAM, readSearchLocale, resolveTranslation } from "@shared/lib/i18n";

import type { RouterContext } from "@app/router-context.ts";
import type { Locale } from "@shared/lib/i18n";


interface RootSearch {
    lang?: Locale;
}

const PRELOADED_FONTS = [
    "/fonts/onest-latin-400-800.woff2",
    "/fonts/ibm-plex-mono-latin-400.woff2",
    "/fonts/noto-sans-mono-latin-520.woff2",
] as const;

const UNCACHED_REDIRECT_HEADERS = {
    "Cache-Control": "private, no-store",
    "Vary": "Cookie",
};

const hasPublicLocaleParam = (publicHref: string): boolean => {
    return new URL(publicHref, "http://localhost").searchParams.has(LOCALE_PARAM);
};

const preferredLocaleOf = (search: RootSearch): Locale | null => {
    if (search.lang) {
        return null;
    }

    const cookieLocale = readLocaleCookie();
    return cookieLocale && cookieLocale !== FALLBACK_LOCALE ? cookieLocale : null;
};


export const Route = createRootRouteWithContext<RouterContext>()({
    component: RootLayout,
    validateSearch: (search: Record<string, unknown>): RootSearch => {
        const lang = search[LOCALE_PARAM];

        return typeof lang === "string" && isSupportedLocale(lang) ? { lang } : {};
    },
    search: {
        middlewares: [retainSearchParams([LOCALE_PARAM])],
    },
    beforeLoad: ({ location }) => {
        if (hasPublicLocaleParam(location.publicHref)) {
            throw redirect({
                to: location.pathname,
                search: location.search,
                hash: location.hash,
                replace: true,
                statusCode: 301,
            });
        }

        const preferredLocale = preferredLocaleOf(location.search);
        if (preferredLocale) {
            throw redirect({
                to: location.pathname,
                search: { ...location.search, lang: preferredLocale },
                hash: location.hash,
                replace: true,
                headers: UNCACHED_REDIRECT_HEADERS,
            });
        }

        return { locale: readSearchLocale(location.search) };
    },
    loader: async ({ context }) => {
        const [translationOverrides, isConsentRequired] = await Promise.all([
            loadTranslationOverrides({ client: context.apiServers.translationApi }),
            resolveChoiceRequirement().catch(() => {
                return true;
            }),
        ]);

        return { translationOverrides, isConsentRequired };
    },
    staleTime: Infinity,
    shouldReload: false,
    head: ({ match, loaderData }) => {
        const translation = resolveTranslation(match.context.locale, loaderData?.translationOverrides);

        return {
            meta: [
                { charSet: "utf-8" },
                { name: "viewport", content: "width=device-width, initial-scale=1" },
                { name: "theme-color", content: "#161a22" },
                { title: translation.meta.not_found_title },
                { property: "og:site_name", content: translation.meta.site_name },
            ],
            links: [
                { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
                { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
                { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
                { rel: "manifest", href: "/site.webmanifest" },
                ...PRELOADED_FONTS.map((href) => ({
                    rel: "preload",
                    href,
                    as: "font",
                    type: "font/woff2",
                    crossOrigin: "anonymous" as const,
                })),
                { rel: "preload", href: mainCss, as: "style" },
                { rel: "stylesheet", href: mainCss },
            ]
        };
    }
});
