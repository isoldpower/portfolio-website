import { useCallback, useMemo } from "react";

import { DEMO_TIMEOUT_EVENT, MAX_MESSAGE_LENGTH, RENDER_ERROR_EVENT } from "./constants.ts";

import type { CaptureOptions, Properties } from "posthog-js";


interface TrackedDemoTimeout {
    project: string;
    demoKind: "web" | "terminal";
    attempt: number;
    isFinal: boolean;
    timeoutMs: number;
}

interface TrackedRenderError {
    scope: string;
    error: unknown;
}

interface UseLoadFailureTrackingParams {
    capture: (
        event: string,
        properties?: Properties,
        options?: CaptureOptions
    ) => void;
}

interface UseLoadFailureTrackingReturn {
    trackDemoTimeout: (timeout: TrackedDemoTimeout) => void;
    trackRenderError: (failure: TrackedRenderError) => void;
}

const useLoadFailureTracking = ({
    capture
}: UseLoadFailureTrackingParams): UseLoadFailureTrackingReturn => {
    const trackDemoTimeout = useCallback((timeout: TrackedDemoTimeout) => {
        capture(DEMO_TIMEOUT_EVENT, {
            project: timeout.project,
            demo_kind: timeout.demoKind,
            attempt: timeout.attempt,
            is_final: timeout.isFinal,
            timeout_ms: timeout.timeoutMs,
        });
    }, [capture]);

    const messageOf = useCallback((error: unknown): string => {
        const message = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
        return message.slice(0, MAX_MESSAGE_LENGTH);
    }, []);

    const trackRenderError = useCallback((failure: TrackedRenderError) => {
        capture(RENDER_ERROR_EVENT, {
            scope: failure.scope,
            message: messageOf(failure.error),
            path: window.location.pathname,
        });
    }, [capture, messageOf]);

    return useMemo(() => {
        return { trackDemoTimeout, trackRenderError };
    }, [trackDemoTimeout, trackRenderError]);
};

export { useLoadFailureTracking };
export type {
    TrackedDemoTimeout,
    TrackedRenderError,
    UseLoadFailureTrackingParams,
    UseLoadFailureTrackingReturn
};
