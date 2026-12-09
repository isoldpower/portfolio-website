import { useCallback, useEffect, useState } from "react";

import { POSTHOG_KEY, POSTHOG_OPTIONS } from "./config.ts";
import { IDLE_POSTHOG_INSTANCE } from "./constants.ts";
import { usePosthogModule } from "./use-posthog-module.ts";
import { usePrivacySignal } from "./use-privacy-signal.ts";

import type { PostHog } from "posthog-js";


interface UsePosthogInstanceParams {
    isConsentRequired: boolean;
}

interface UsePosthogInstanceReturn {
    posthogClient: PostHog | null;
    hasPrivacySignal: boolean;
}

const usePosthogInstance = ({
    isConsentRequired
}: UsePosthogInstanceParams): UsePosthogInstanceReturn => {
    const posthogSdk = usePosthogModule();
    const readPrivacySignal = usePrivacySignal();
    const [instance, setInstance] = useState<UsePosthogInstanceReturn>(IDLE_POSTHOG_INSTANCE);

    const optInUnrestrictedVisitor = useCallback((
        posthogClient: PostHog,
        isOptOutByDefault: boolean
    ) => {
        const isUndecided = posthogClient.get_explicit_consent_status() === "pending";

        if (!isOptOutByDefault && isUndecided) {
            posthogClient.opt_in_capturing({ captureEventName: false });
        }
    }, []);

    const startPosthog = useCallback((
        posthogClient: PostHog,
        isOptOutByDefault: boolean
    ): PostHog => {
        if (posthogClient.__loaded) {
            return posthogClient;
        }

        posthogClient.init(POSTHOG_KEY, {
            ...POSTHOG_OPTIONS,
            opt_out_capturing_by_default: isOptOutByDefault,
            loaded: () => optInUnrestrictedVisitor(
                posthogClient,
                isOptOutByDefault
            )
        });

        return posthogClient;
    }, [optInUnrestrictedVisitor]);

    const connectPosthog = useCallback((loadedSdk: PostHog) => {
        const hasPrivacySignal = readPrivacySignal();
        const posthogClient = startPosthog(
            loadedSdk,
            isConsentRequired || hasPrivacySignal
        );

        setInstance({ posthogClient, hasPrivacySignal });
    }, [isConsentRequired, readPrivacySignal, startPosthog]);

    useEffect(() => {
        if (posthogSdk) {
            connectPosthog(posthogSdk);
        }
    }, [posthogSdk, connectPosthog]);

    return instance;
};

export { usePosthogInstance };
export type { UsePosthogInstanceParams, UsePosthogInstanceReturn };
