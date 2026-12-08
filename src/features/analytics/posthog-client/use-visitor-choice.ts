import { useCallback, useMemo, useState } from "react";

import type { PostHog, Properties } from "posthog-js";


type AnalyticsConsentStatus = "granted" | "denied" | "pending";

interface UseVisitorChoiceParams {
    client: PostHog | null;
    preservedProperties: readonly string[];
}

interface UseVisitorChoiceReturn {
    consentStatus: AnalyticsConsentStatus | null;
    isCookieless: boolean;
    accept: () => void;
    decline: () => void;
}

const useVisitorChoice = ({ client, preservedProperties }: UseVisitorChoiceParams): UseVisitorChoiceReturn => {
    const [decision, setDecision] = useState<AnalyticsConsentStatus | null>(null);
    const consentStatus = decision ?? client?.get_explicit_consent_status() ?? null;
    const isCookieless = client?.has_opted_out_capturing() ?? false;

    const switchMode = useCallback((applyChoice: (instance: PostHog) => void) => {
        if (!client) {
            return;
        }

        const preserved = preservedProperties.reduce<Properties>((properties, key) => {
            const value: unknown = client.get_property(key);
            return value === undefined ? properties : { ...properties, [key]: value };
        }, {});

        applyChoice(client);
        client.register(preserved);
    }, [client, preservedProperties]);

    const accept = useCallback(() => {
        switchMode((instance) => {
            instance.opt_in_capturing();
        });
        setDecision("granted");
    }, [switchMode]);

    const decline = useCallback(() => {
        switchMode((instance) => {
            instance.opt_out_capturing();
        });
        setDecision("denied");
    }, [switchMode]);

    return useMemo(() => {
        return { consentStatus, isCookieless, accept, decline };
    }, [consentStatus, isCookieless, accept, decline]);
};

export { useVisitorChoice };
export type { AnalyticsConsentStatus, UseVisitorChoiceParams, UseVisitorChoiceReturn };
