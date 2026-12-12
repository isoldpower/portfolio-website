import { readMatchOverrides } from "@features/localization/translation-overrides";
import { formatMessage, resolveTranslation } from "@shared/lib/i18n";
import { buildPageHead, trimDescription } from "@shared/lib/seo";

import type { ProjectPageData } from "@pages/project/types.ts";
import type { Locale } from "@shared/lib/i18n";


interface ProjectHeadLoaderParams {
    match: { context: { locale: Locale } };
    matches: readonly { loaderData?: unknown }[];
    params: { slug: string };
    loaderData?: ProjectPageData | undefined;
}

const projectHeadLoader = ({ match, matches, params, loaderData }: ProjectHeadLoaderParams) => {
    const { locale } = match.context;
    const translation = resolveTranslation(locale, readMatchOverrides(matches));

    if (!loaderData) {
        return { meta: [{ title: translation.meta.not_found_title }] };
    }

    const { project } = loaderData;
    const values = { title: project.title };
    const storyContext = project.story.context[locale] ?? project.story.context.en ?? "";

    return buildPageHead({
        locale,
        pathname: `/projects/${params.slug}`,
        title: formatMessage(translation.meta.project_title, values),
        description: trimDescription(storyContext || formatMessage(translation.meta.project_description, values)),
        siteName: translation.meta.site_name,
        type: "article",
    });
};

export { projectHeadLoader };
