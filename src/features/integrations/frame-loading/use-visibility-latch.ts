import { useCallback, useMemo, useState } from "react";

import { useIntersectionRef } from "@shared/lib/hooks";

import { VISIBILITY_MARGIN } from "./constants.ts";

import type { RefCallback } from "react";


interface UseVisibilityLatchReturn<TElement extends Element> {
    ref: RefCallback<TElement>;
    hasEntered: boolean;
}

const useVisibilityLatch = <TElement extends Element>(): UseVisibilityLatchReturn<TElement> => {
    const [hasEntered, setHasEntered] = useState(false);

    const latchVisibility = useCallback((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
            setHasEntered(true);
        }
    }, []);

    const ref = useIntersectionRef<TElement>({ onChange: latchVisibility, rootMargin: VISIBILITY_MARGIN });

    return useMemo(() => {
        return { ref, hasEntered };
    }, [ref, hasEntered]);
};

export { useVisibilityLatch };
export type { UseVisibilityLatchReturn };
