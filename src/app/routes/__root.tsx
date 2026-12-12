import { createRootRouteWithContext } from "@tanstack/react-router";
import { resolveLocale } from "@app/providers/i18n";
import { RootLayout } from "@app/root-layout.tsx";
import mainCss from "@app/style/globals.css?url";
import { resolveChoiceRequirement } from "@features/analytics/visitor-region";
import { loadTranslationOverrides } from "@features/localization/translation-overrides";
import { TRANSLATION_RESOURCES } from "@shared/lib/i18n";

import type { RouterContext } from "@app/router-context.ts";


const PRELOADED_FONTS = [
    "/fonts/onest-latin-400-800.woff2",
    "/fonts/ibm-plex-mono-latin-400.woff2",
    "/fonts/noto-sans-mono-latin-520.woff2",
] as const;


export const Route = createRootRouteWithContext<RouterContext>()({
    component: RootLayout,
    beforeLoad: () => ({
        locale: resolveLocale()
    }),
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
    head: ({ match, loaderData }) => ({
        meta: [
            { charSet: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=1" },
            { name: "theme-color", content: "#161a22" },
            { title: loaderData?.translationOverrides[match.context.locale]?.meta?.title
                    ?? TRANSLATION_RESOURCES[match.context.locale].translation.meta.title },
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
    })
});
