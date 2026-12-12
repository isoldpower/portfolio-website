import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

import type { RefObject } from "react";


interface UseTextCollapseReturn {
    contentRef: RefObject<HTMLElement | null>;
    contentId: string;
    isExpanded: boolean;
    isOverflowing: boolean;
    toggle: () => void;
}

const useTextCollapse = (): UseTextCollapseReturn => {
    const contentRef = useRef<HTMLElement>(null);
    const contentId = useId();
    const [isExpanded, setIsExpanded] = useState(false);
    const [isOverflowing, setIsOverflowing] = useState(false);

    const toggle = useCallback(() => {
        setIsExpanded((wasExpanded) => {
            return !wasExpanded;
        });
    }, []);

    const measure = useCallback(() => {
        const element = contentRef.current;

        if (element) {
            setIsOverflowing(element.scrollHeight > element.clientHeight + 1);
        }
    }, []);

    useEffect(() => {
        const element = contentRef.current;

        if (!element || isExpanded) {
            return;
        }

        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [isExpanded, measure]);

    return useMemo(() => {
        return { contentRef, contentId, isExpanded, isOverflowing: isOverflowing || isExpanded, toggle };
    }, [contentId, isExpanded, isOverflowing, toggle]);
};

export { useTextCollapse };
export type { UseTextCollapseReturn };
