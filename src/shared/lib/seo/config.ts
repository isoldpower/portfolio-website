const SITE_ORIGIN = "https://nikitalapin.dev";

const SOCIAL_IMAGE = {
    path: "/images/og/cover.png",
    width: 1200,
    height: 630,
} as const;

const OPEN_GRAPH_LOCALES = {
    en: "en_US",
    ru: "ru_RU",
} as const;

export { OPEN_GRAPH_LOCALES, SITE_ORIGIN, SOCIAL_IMAGE };
