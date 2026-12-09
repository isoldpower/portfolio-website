import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect } from "react";

import { resolveReferral } from "./api/resolve-referral.ts";
import { REFERRAL_CODE_PATTERN, REFERRAL_LANDED_EVENT, REFERRAL_PARAM } from "./constants.ts";

import type { ResolvedReferral } from "./api/resolve-referral.ts";
import type { PostHog } from "posthog-js";


interface UseReferralAttributionParams {
    posthogClient: PostHog | null;
}

const useReferralAttribution = ({ posthogClient }: UseReferralAttributionParams): void => {
    const resolve = useServerFn(resolveReferral);

    const readReferralCode = useCallback((): string | null => {
        const referralCode = new URLSearchParams(window.location.search)
            .get(REFERRAL_PARAM)
            ?.toLowerCase();

        return referralCode && REFERRAL_CODE_PATTERN.test(referralCode)
            ? referralCode
            : null;
    }, []);

    const registerResolvedReferral = useCallback((
        activeClient: PostHog,
        referral: ResolvedReferral | null
    ) => {
        if (referral) {
            activeClient.register({
                ref_company: referral.company,
                ref_position: referral.position
            });
        }

        activeClient.capture(
            REFERRAL_LANDED_EVENT,
            { is_known_ref: referral !== null }
        );
    }, []);

    const attributeReferral = useCallback(async (
        activeClient: PostHog,
        referralCode: string
    ) => {
        activeClient.register({ ref: referralCode });

        try {
            const referral = await resolve({ data: { code: referralCode } });
            registerResolvedReferral(activeClient, referral);
        } catch {
            return;
        }
    }, [resolve, registerResolvedReferral]);

    useEffect(() => {
        const referralCode = readReferralCode();

        if (posthogClient && referralCode) {
            void attributeReferral(posthogClient, referralCode);
        }
    }, [posthogClient, readReferralCode, attributeReferral]);
};

export { useReferralAttribution };
export type { UseReferralAttributionParams };
