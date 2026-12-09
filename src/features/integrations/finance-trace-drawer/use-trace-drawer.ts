import { useCallback, useMemo, useRef } from "react";

import { useInView, usePreferredScrollBehavior } from "@shared/lib/hooks";

import type { RefCallback } from "react";


const STATUS_VIEW_MARGIN = "0px 0px -80px 0px";

interface UseTraceDrawerReturn {
    triggerRef: RefCallback<HTMLButtonElement>;
    isDrawerHidden: boolean;
    revealPanel: () => void;
}

const useTraceDrawer = (): UseTraceDrawerReturn => {
    const { ref: observeTrigger, isInView: isTriggerInView } = useInView<HTMLButtonElement>({
        rootMargin: STATUS_VIEW_MARGIN
    });
    const triggerElementRef = useRef<HTMLButtonElement | null>(null);
    const scrollBehavior = usePreferredScrollBehavior();
    const isDrawerHidden = isTriggerInView !== false;

    const triggerRef = useCallback<RefCallback<HTMLButtonElement>>((triggerElement) => {
        triggerElementRef.current = triggerElement;
        const stopObserving = observeTrigger(triggerElement);

        return () => {
            triggerElementRef.current = null;
            if (typeof stopObserving === "function") {
                stopObserving();
            }
        };
    }, [observeTrigger]);

    const revealPanel = useCallback(() => {
        const trigger = triggerElementRef.current;

        if (trigger === null) {
            return;
        }

        trigger.scrollIntoView({
            behavior: scrollBehavior,
            block: "start",
        });
        trigger.focus({ preventScroll: true });
    }, [scrollBehavior]);

    return useMemo(() => ({
        triggerRef,
        isDrawerHidden,
        revealPanel,
    }), [triggerRef, isDrawerHidden, revealPanel]);
};

export { useTraceDrawer };
export type { UseTraceDrawerReturn };
