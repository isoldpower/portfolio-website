import type { TranslationOverrides } from "@shared/lib/i18n";


interface MatchWithLoaderData {
    loaderData?: unknown;
}

const readMatchOverrides = (matches: readonly MatchWithLoaderData[]): TranslationOverrides | undefined => {
    const rootData = matches[0]?.loaderData as { translationOverrides?: TranslationOverrides } | undefined;

    return rootData?.translationOverrides;
};

export { readMatchOverrides };
