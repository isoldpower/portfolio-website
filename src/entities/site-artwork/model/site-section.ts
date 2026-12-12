const SITE_SECTIONS = [
    "about",
    "portfolio",
    "project-browser",
    "experience",
    "contacts"
] as const;

type SiteSection = (typeof SITE_SECTIONS)[number];

export { SITE_SECTIONS };
export type { SiteSection };
