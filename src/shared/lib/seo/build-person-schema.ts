import { SITE_ORIGIN } from "./config.ts";


interface PersonSchemaOptions {
    name: string;
    jobTitle: string;
    sameAs: string[];
}

const buildPersonSchema = ({ name, jobTitle, sameAs }: PersonSchemaOptions) => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "Person",
        name,
        jobTitle,
        url: SITE_ORIGIN,
        sameAs,
    };

    return {
        type: "application/ld+json",
        children: JSON.stringify(schema).replace(/</g, "\\u003c"),
    };
};

export { buildPersonSchema };
export type { PersonSchemaOptions };
