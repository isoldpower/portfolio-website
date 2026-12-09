import { useCallback, useMemo } from "react";
import { CONTACT_CLICK_EVENT, UNKNOWN_LINK_DETAILS } from "./constants.ts";

import type { CaptureOptions, Properties } from "posthog-js";


interface TrackedContact {
    label: string;
    url: string;
}

interface UseContactClickTrackingParams {
    capture: (
        event: string,
        properties?: Properties,
        options?: CaptureOptions
    ) => void;
}

interface UseContactClickTrackingReturn {
    trackContactClick: (contact: TrackedContact) => void;
}

const useContactClickTracking = ({
    capture
}: UseContactClickTrackingParams): UseContactClickTrackingReturn => {
    const linkDetailsOf = useCallback((url: string) => {
        try {
            const { protocol, hostname } = new URL(url);

            return {
                link_type: protocol.replace(":", ""),
                link_host: hostname || null,
            };
        } catch {
            return UNKNOWN_LINK_DETAILS;
        }
    }, []);

    const trackContactClick = useCallback((contact: TrackedContact) => {
        capture(CONTACT_CLICK_EVENT, {
            channel: contact.label.trim().toLowerCase(),
            ...linkDetailsOf(contact.url),
        }, { transport: "sendBeacon" });
    }, [capture, linkDetailsOf]);

    return useMemo(() => ({
        trackContactClick
    }), [trackContactClick]);
};

export { useContactClickTracking };
export type { TrackedContact, UseContactClickTrackingParams, UseContactClickTrackingReturn };
