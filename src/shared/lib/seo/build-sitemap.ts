import { localizePath, SUPPORTED_LOCALES } from "@shared/lib/i18n";

import { absoluteUrl } from "./build-page-head.ts";


const escapeXml = (value: string): string => {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
};

const buildUrlEntry = (pathname: string): string[] => {
    const alternates = SUPPORTED_LOCALES.map((locale) => {
        const href = escapeXml(absoluteUrl(localizePath(pathname, locale)));
        return `    <xhtml:link rel="alternate" hreflang="${locale}" href="${href}"/>`;
    });

    return SUPPORTED_LOCALES.map((locale) => [
        "  <url>",
        `    <loc>${escapeXml(absoluteUrl(localizePath(pathname, locale)))}</loc>`,
        ...alternates,
        "  </url>",
    ].join("\n"));
};

const buildSitemap = (pathnames: string[]): string => {
    return [
        `<?xml version="1.0" encoding="UTF-8"?>`,
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
        ...pathnames.flatMap(buildUrlEntry),
        `</urlset>`,
        "",
    ].join("\n");
};

export { buildSitemap };
