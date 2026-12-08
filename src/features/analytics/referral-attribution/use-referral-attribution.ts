import { useServerFn } from "@tanstack/react-start";
import { useEffect } from "react";

import { resolveReferral } from "./api/resolve-referral.ts";
import { REFERRAL_CODE_PATTERN, REFERRAL_PARAM } from "./constants.ts";

import type { PostHog } from "posthog-js";


interface UseReferralAttributionParams {
    client: PostHog | null;
}

const useReferralAttribution = ({ client }: UseReferralAttributionParams): void => {
    const resolve = useServerFn(resolveReferral);

    useEffect(() => {
        const code = new URLSearchParams(window.location.search).get(REFERRAL_PARAM)?.toLowerCase();
        if (!client || !code || !REFERRAL_CODE_PATTERN.test(code)) {
            return;
        }

        client.register({ ref: code });
        resolve({ data: { code } })
            .catch(() => {
                return null;
            })
            .then((referral) => {
                if (referral) {
                    client.register({ ref_company: referral.company, ref_position: referral.position });
                }

                client.capture("referral_landed", { is_known_ref: referral !== null });
            });
    }, [client, resolve]);
};

export { useReferralAttribution };
export type { UseReferralAttributionParams };
