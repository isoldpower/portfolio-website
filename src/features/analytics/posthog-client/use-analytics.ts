import { use, useCallback, useMemo } from "react";

import { AnalyticsContext } from "./analytics-context.ts";

import type { AnalyticsContextValue } from "./analytics-context.ts";
import type { CaptureOptions, Properties } from "posthog-js";


type UseAnalyticsReturn = AnalyticsContextValue & {
    capture: (
        event: string,
        properties?: Properties,
        options?: CaptureOptions
    ) => void;
};

const useAnalytics = (): UseAnalyticsReturn => {
    const context = use(AnalyticsContext);
    const { posthogClient } = context;

    const capture = useCallback((
        event: string,
        properties?: Properties,
        options?: CaptureOptions,
    ) => {
        posthogClient?.capture(event, properties, options);
    }, [posthogClient]);

    return useMemo(() => ({
        ...context,
        capture
    }), [context, capture]);
};

export { useAnalytics };
export type { UseAnalyticsReturn };
