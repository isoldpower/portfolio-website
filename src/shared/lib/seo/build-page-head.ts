import { FALLBACK_LOCALE, localizePath, SUPPORTED_LOCALES } from "@shared/lib/i18n";

import { OPEN_GRAPH_LOCALES, SITE_ORIGIN, SOCIAL_IMAGE } from "./config.ts";

import type { Locale } from "@shared/lib/i18n";


interface PageHeadOptions {
    locale: Locale;
    pathname: string;
    title: string;
    description: string;
    siteName: string;
    type?: "website" | "article" | "profile";
}

interface PageHead {
    meta: Record<string, string>[];
    links: Record<string, string>[];
}

const absoluteUrl = (path: string): string => {
    return new URL(path, SITE_ORIGIN).href;
};

const buildAlternateLinks = (pathname: string): Record<string, string>[] => {
    const localeLinks = SUPPORTED_LOCALES.map((locale) => ({
        rel: "alternate",
        hrefLang: locale,
        href: absoluteUrl(localizePath(pathname, locale)),
    }));

    return [
        ...localeLinks,
        { rel: "alternate", hrefLang: "x-default", href: absoluteUrl(localizePath(pathname, FALLBACK_LOCALE)) },
    ];
};

const buildPageHead = ({
    locale,
    pathname,
    title,
    description,
    siteName,
    type = "website",
}: PageHeadOptions): PageHead => {
    const canonicalUrl = absoluteUrl(localizePath(pathname, locale));
    const imageUrl = absoluteUrl(SOCIAL_IMAGE.path);
    const alternateLocales = SUPPORTED_LOCALES.filter((candidate) => {
        return candidate !== locale;
    });

    return {
        meta: [
            { title },
            { name: "description", content: description },
            { property: "og:type", content: type },
            { property: "og:site_name", content: siteName },
            { property: "og:title", content: title },
            { property: "og:description", content: description },
            { property: "og:url", content: canonicalUrl },
            { property: "og:image", content: imageUrl },
            { property: "og:image:width", content: String(SOCIAL_IMAGE.width) },
            { property: "og:image:height", content: String(SOCIAL_IMAGE.height) },
            { property: "og:locale", content: OPEN_GRAPH_LOCALES[locale] },
            ...alternateLocales.map((alternate) => ({
                property: `og:locale:alternate:${alternate}`,
                content: OPEN_GRAPH_LOCALES[alternate],
            })),
            { name: "twitter:card", content: "summary_large_image" },
            { name: "twitter:title", content: title },
            { name: "twitter:description", content: description },
            { name: "twitter:image", content: imageUrl },
        ],
        links: [
            { rel: "canonical", href: canonicalUrl },
            ...buildAlternateLinks(pathname),
        ],
    };
};

const trimDescription = (text: string, maxLength = 160): string => {
    const singleLine = text.replace(/\s+/g, " ").trim();

    if (singleLine.length <= maxLength) {
        return singleLine;
    }

    const cut = singleLine.slice(0, maxLength - 1);
    return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:—-]+$/, "")}…`;
};

export { absoluteUrl, buildPageHead, trimDescription };
export type { PageHead, PageHeadOptions };
