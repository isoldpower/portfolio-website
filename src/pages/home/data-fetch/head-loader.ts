import { readMatchOverrides } from "@features/localization/translation-overrides";
import { resolveTranslation } from "@shared/lib/i18n";
import { buildPageHead, buildPersonSchema } from "@shared/lib/seo";

import type { ContactEntry } from "@entities/site-artwork/model";
import type { Locale } from "@shared/lib/i18n";


interface HomeHeadLoaderParams {
    match: { context: { locale: Locale } };
    matches: readonly { loaderData?: unknown }[];
    loaderData?: { contacts: ContactEntry[] } | undefined;
}

const isProfileUrl = (url: string): boolean => {
    return url.startsWith("https://");
};

const homeHeadLoader = ({ match, matches, loaderData }: HomeHeadLoaderParams) => {
    const { locale } = match.context;
    const translation = resolveTranslation(locale, readMatchOverrides(matches));
    const pageHead = buildPageHead({
        locale,
        pathname: "/",
        title: translation.meta.title,
        description: translation.meta.description,
        siteName: translation.meta.site_name,
        type: "profile",
    });
    const personSchema = buildPersonSchema({
        name: translation.meta.site_name,
        jobTitle: translation.meta.job_title,
        sameAs: (loaderData?.contacts ?? []).map((contact) => contact.url).filter(isProfileUrl),
    });

    return {
        meta: pageHead.meta,
        links: pageHead.links,
        scripts: [personSchema],
    };
};

export { homeHeadLoader };
