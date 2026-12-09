import { useCallback, useState } from "react";

import { useIntersectionRef } from "./use-intersection-ref.ts";

import type { RefCallback } from "react";


interface UseInViewOptions {
    rootMargin?: string;
}

interface UseInViewReturn<TElement extends Element> {
    ref: RefCallback<TElement>;
    isInView: boolean | null;
}

const useInView = <TElement extends Element>({
    rootMargin = "0px"
}: UseInViewOptions = {}): UseInViewReturn<TElement> => {
    const [isInView, setIsInView] = useState<boolean | null>(null);

    const trackIntersection = useCallback((entry: IntersectionObserverEntry) => {
        setIsInView(entry.isIntersecting);
    }, []);

    const ref = useIntersectionRef<TElement>({ onChange: trackIntersection, rootMargin });

    return { ref, isInView };
};

export { useInView };
export type { UseInViewOptions, UseInViewReturn };
