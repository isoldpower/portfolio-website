import { useEffect, useMemo, useState } from "react";

import { POSTHOG_KEY, POSTHOG_OPTIONS } from "./config.ts";

import type { PostHog } from "posthog-js";


interface UsePosthogInstanceParams {
    isConsentRequired: boolean;
}

interface UsePosthogInstanceReturn {
    client: PostHog | null;
    hasPrivacySignal: boolean;
}

const usePosthogInstance = ({ isConsentRequired }: UsePosthogInstanceParams): UsePosthogInstanceReturn => {
    const [client, setClient] = useState<PostHog | null>(null);
    const [hasPrivacySignal, setHasPrivacySignal] = useState(false);

    useEffect(() => {
        if (!POSTHOG_KEY) {
            return;
        }

        let isCurrent = true;
        const isSignalled = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

        const isOptOutByDefault = isConsentRequired || isSignalled;

        import("posthog-js").then(({ default: posthog }) => {
            const instance = posthog.__loaded
                ? posthog
                : posthog.init(POSTHOG_KEY, {
                    ...POSTHOG_OPTIONS,
                    opt_out_capturing_by_default: isOptOutByDefault,
                    loaded: () => {
                        if (!isOptOutByDefault && posthog.get_explicit_consent_status() === "pending") {
                            posthog.opt_in_capturing({ captureEventName: false });
                        }
                    },
                }) ?? posthog;

            if (isCurrent) {
                setHasPrivacySignal(isSignalled);
                setClient(instance);
            }
        });

        return () => {
            isCurrent = false;
        };
    }, [isConsentRequired]);

    return useMemo(() => {
        return { client, hasPrivacySignal };
    }, [client, hasPrivacySignal]);
};

export { usePosthogInstance };
export type { UsePosthogInstanceParams, UsePosthogInstanceReturn };
