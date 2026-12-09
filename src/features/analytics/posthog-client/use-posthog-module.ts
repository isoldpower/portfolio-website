import { useCallback, useEffect, useState } from "react";

import { POSTHOG_KEY } from "./config.ts";

import type { PostHog } from "posthog-js";


const usePosthogModule = (): PostHog | null => {
    const [posthogSdk, setPosthogSdk] = useState<PostHog | null>(null);

    const loadPosthogSdk = useCallback(async (): Promise<PostHog> => {
        const { default: loadedSdk } = await import("posthog-js");

        return loadedSdk;
    }, []);

    useEffect(() => {
        if (POSTHOG_KEY) {
            void loadPosthogSdk().then(setPosthogSdk);
        }
    }, [loadPosthogSdk]);

    return posthogSdk;
};

export { usePosthogModule };
