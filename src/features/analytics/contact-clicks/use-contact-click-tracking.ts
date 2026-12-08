import { useCallback, useMemo } from "react";

import type { CaptureOptions, Properties } from "posthog-js";


interface TrackedContact {
    label: string;
    url: string;
}

interface UseContactClickTrackingParams {
    capture: (event: string, properties?: Properties, options?: CaptureOptions) => void;
}

interface UseContactClickTrackingReturn {
    trackContactClick: (contact: TrackedContact) => void;
}

const useContactClickTracking = ({ capture }: UseContactClickTrackingParams): UseContactClickTrackingReturn => {
    const linkDetailsOf = useCallback((url: string) => {
        try {
            const { protocol, hostname } = new URL(url);
            return {
                link_type: protocol.replace(":", ""),
                link_host: hostname || null,
            };
        } catch {
            return { link_type: "unknown", link_host: null };
        }
    }, []);

    const trackContactClick = useCallback((contact: TrackedContact) => {
        capture("contact_clicked", {
            channel: contact.label.trim().toLowerCase(),
            ...linkDetailsOf(contact.url),
        }, { transport: "sendBeacon" });
    }, [capture, linkDetailsOf]);

    return useMemo(() => {
        return { trackContactClick };
    }, [trackContactClick]);
};

export { useContactClickTracking };
export type { TrackedContact, UseContactClickTrackingParams, UseContactClickTrackingReturn };
