import { useCallback, useMemo, useState } from "react";

import type { PostHog, Properties } from "posthog-js";


type AnalyticsConsentStatus = "granted" | "denied" | "pending";

interface UseVisitorChoiceParams {
    posthogClient: PostHog | null;
    preservedProperties: readonly string[];
}

interface UseVisitorChoiceReturn {
    consentStatus: AnalyticsConsentStatus | null;
    isCookieless: boolean;
    accept: () => void;
    decline: () => void;
}

const useVisitorChoice = ({
    posthogClient,
    preservedProperties
}: UseVisitorChoiceParams): UseVisitorChoiceReturn => {
    const [decision, setDecision] = useState<AnalyticsConsentStatus | null>(null);
    const consentStatus = decision ?? posthogClient?.get_explicit_consent_status() ?? null;
    const isCookieless = posthogClient?.has_opted_out_capturing() ?? false;

    const collectPreservedProperties = useCallback((activeClient: PostHog): Properties => {
        return preservedProperties.reduce<Properties>((properties, propertyKey) => {
            const propertyValue: unknown = activeClient.get_property(propertyKey);

            return propertyValue === undefined
                ? properties
                : { ...properties, [propertyKey]: propertyValue };
        }, {});
    }, [preservedProperties]);

    const switchMode = useCallback((applyChoice: (activeClient: PostHog) => void) => {
        if (posthogClient) {
            const preserved = collectPreservedProperties(posthogClient);

            applyChoice(posthogClient);
            posthogClient.register(preserved);
        }
    }, [posthogClient, collectPreservedProperties]);

    const accept = useCallback(() => {
        switchMode((activeClient) => {
            activeClient.opt_in_capturing();
        });
        setDecision("granted");
    }, [switchMode]);

    const decline = useCallback(() => {
        switchMode((activeClient) => {
            activeClient.opt_out_capturing();
        });
        setDecision("denied");
    }, [switchMode]);

    return useMemo(() => {
        return { consentStatus, isCookieless, accept, decline };
    }, [consentStatus, isCookieless, accept, decline]);
};

export { useVisitorChoice };
export type { AnalyticsConsentStatus, UseVisitorChoiceParams, UseVisitorChoiceReturn };
