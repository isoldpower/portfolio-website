import { useCallback } from "react";

import { useIntersectionRef } from "@shared/lib/hooks";

import { VISIBILITY_THRESHOLDS, VISIBLE_THRESHOLD } from "./config.ts";

import type { RefCallback } from "react";


interface UseVisibilityRefParams {
    onVisible: () => void;
    onHidden: () => void;
}

type UseVisibilityRefReturn = RefCallback<HTMLElement>;

const useVisibilityRef = ({ onVisible, onHidden }: UseVisibilityRefParams): UseVisibilityRefReturn => {
    const handleVisibility = useCallback((labelEntry: IntersectionObserverEntry) => {
        if (!labelEntry.isIntersecting) {
            onHidden();
            return;
        }

        if (labelEntry.intersectionRatio >= VISIBLE_THRESHOLD) {
            onVisible();
        }
    }, [onVisible, onHidden]);

    return useIntersectionRef<HTMLElement>({
        onChange: handleVisibility,
        onDetach: onHidden,
        threshold: VISIBILITY_THRESHOLDS,
    });
};

export { useVisibilityRef };
export type { UseVisibilityRefParams, UseVisibilityRefReturn };
