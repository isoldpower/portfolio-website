import type { UsePosthogInstanceReturn } from "./use-posthog-instance.ts";


const IDLE_POSTHOG_INSTANCE: UsePosthogInstanceReturn = {
    posthogClient: null,
    hasPrivacySignal: false,
};

export { IDLE_POSTHOG_INSTANCE };
