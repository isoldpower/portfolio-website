import { createContext } from "react";

import type { AnalyticsConsentStatus } from "./use-visitor-choice.ts";
import type { PostHog } from "posthog-js";


interface AnalyticsContextValue {
    posthogClient: PostHog | null;
    isConsentRequired: boolean;
    hasPrivacySignal: boolean;
    consentStatus: AnalyticsConsentStatus | null;
    isCookieless: boolean;
    accept: () => void;
    decline: () => void;
}

const AnalyticsContext = createContext<AnalyticsContextValue>({
    posthogClient: null,
    isConsentRequired: true,
    hasPrivacySignal: false,
    consentStatus: null,
    isCookieless: false,
    accept: () => {},
    decline: () => {},
});

export { AnalyticsContext };
export type { AnalyticsContextValue };
