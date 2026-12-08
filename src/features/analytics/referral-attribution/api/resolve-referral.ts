import { createClient } from "@sanity/client";
import { createServerFn } from "@tanstack/react-start";

import { REFERRAL_CODE_PATTERN } from "../constants.ts";


interface ResolveReferralInput {
    code: string;
}

interface ResolvedReferral {
    company: string;
    position: string | null;
}

const REFERRAL_QUERY = `*[_type == "referral" && code == $code][0]{
    company,
    "position": coalesce(position, null)
}`;

const resolveReferral = createServerFn({ method: "POST" })
    .validator((input: ResolveReferralInput): ResolveReferralInput => {
        if (typeof input?.code !== "string" || !REFERRAL_CODE_PATTERN.test(input.code)) {
            throw new Error("Invalid referral code");
        }

        return { code: input.code };
    })
    .handler(async ({ data }): Promise<ResolvedReferral | null> => {
        const token = process.env.SANITY_READ_TOKEN;
        if (!token) {
            return null;
        }

        const client = createClient({
            projectId: import.meta.env.CLIENT_SANITY_PROJECT_ID,
            dataset: import.meta.env.CLIENT_SANITY_DATASET,
            apiVersion: import.meta.env.CLIENT_SANITY_API_VERSION,
            perspective: "published",
            useCdn: false,
            token,
        });

        try {
            return await client.fetch<ResolvedReferral | null>(REFERRAL_QUERY, { code: data.code });
        } catch {
            return null;
        }
    });

export { resolveReferral };
export type { ResolveReferralInput, ResolvedReferral };
