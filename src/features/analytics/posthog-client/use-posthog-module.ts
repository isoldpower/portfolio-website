import { useCallback, useEffect, useState } from "react";

import { POSTHOG_KEY } from "./config.ts";

import type { PostHog } from "posthog-js";


const usePosthogModule = (): PostHog | null => {
    const [posthogSdk, setPosthogSdk] = useState<PostHog | null>(null);

    const loadBundledExtensions = useCallback(async () => {
        await Promise.all([
            import("posthog-js/dist/posthog-recorder"),
            import("posthog-js/dist/web-vitals-with-attribution"),
            import("posthog-js/dist/dead-clicks-autocapture"),
        ]);
    }, []);

    const loadPosthogSdk = useCallback(async (): Promise<PostHog> => {
        const [{ default: loadedSdk }] = await Promise.all([
            import("posthog-js"),
            loadBundledExtensions(),
        ]);

        return loadedSdk;
    }, [loadBundledExtensions]);

    useEffect(() => {
        if (POSTHOG_KEY) {
            void loadPosthogSdk().then(setPosthogSdk);
        }
    }, [loadPosthogSdk]);

    return posthogSdk;
};

export { usePosthogModule };
