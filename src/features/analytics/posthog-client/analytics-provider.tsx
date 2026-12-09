import { useMemo } from "react";

import { AnalyticsContext } from "./analytics-context.ts";
import { usePosthogInstance } from "./use-posthog-instance.ts";
import { useVisitorChoice } from "./use-visitor-choice.ts";

import type { FC, ReactNode } from "react";


interface AnalyticsProviderProps {
    children: ReactNode;
    isConsentRequired: boolean;
    preservedProperties: readonly string[];
}

const AnalyticsProvider: FC<AnalyticsProviderProps> = ({
    children,
    isConsentRequired,
    preservedProperties
}) => {
    const { posthogClient, hasPrivacySignal } = usePosthogInstance({ isConsentRequired });
    const choice = useVisitorChoice({ posthogClient, preservedProperties });

    const value = useMemo(() => ({
        posthogClient,
        isConsentRequired,
        hasPrivacySignal,
        ...choice
    }), [posthogClient, isConsentRequired, hasPrivacySignal, choice]);

    return (
        <AnalyticsContext value={value}>
            {children}
        </AnalyticsContext>
    );
};

export { AnalyticsProvider };
export type { AnalyticsProviderProps };
