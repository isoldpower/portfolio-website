import { useCallback } from "react";

import type { RefCallback } from "react";


interface UseIntersectionRefParams<TElement extends Element> {
    onChange: (entry: IntersectionObserverEntry, element: TElement) => void;
    onDetach?: () => void;
    threshold?: number | number[];
    rootMargin?: string;
}

type UseIntersectionRefReturn<TElement extends Element> = RefCallback<TElement>;

const useIntersectionRef = <TElement extends Element>({
    onChange,
    onDetach,
    threshold,
    rootMargin
}: UseIntersectionRefParams<TElement>): UseIntersectionRefReturn<TElement> => {
    return useCallback<RefCallback<TElement>>((element) => {
        if (element === null) {
            return undefined;
        }

        const intersectionObserver = new IntersectionObserver(([entry]) => {
            if (entry) {
                onChange(entry, element);
            }
        }, { threshold, rootMargin });

        intersectionObserver.observe(element);

        return () => {
            intersectionObserver.disconnect();
            onDetach?.();
        };
    }, [onChange, onDetach, threshold, rootMargin]);
};

export { useIntersectionRef };
export type { UseIntersectionRefParams, UseIntersectionRefReturn };
