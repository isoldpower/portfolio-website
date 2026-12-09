import { useCallback, useMemo, useRef } from "react";

import { useInView, usePreferredScrollBehavior } from "@shared/lib/hooks";

import type { RefCallback, RefObject } from "react";


const PANEL_VIEW_MARGIN = "0px 0px -80px 0px";

interface UseTraceDrawerReturn {
    panelRef: RefCallback<HTMLDivElement>;
    triggerRef: RefObject<HTMLButtonElement | null>;
    isDrawerHidden: boolean;
    revealPanel: () => void;
}

const useTraceDrawer = (): UseTraceDrawerReturn => {
    const { ref: panelRef, isInView: isPanelInView } = useInView<HTMLDivElement>({ rootMargin: PANEL_VIEW_MARGIN });
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const scrollBehavior = usePreferredScrollBehavior();
    const isDrawerHidden = isPanelInView !== false;

    const revealPanel = useCallback(() => {
        const trigger = triggerRef.current;

        if (trigger === null) {
            return;
        }

        trigger.scrollIntoView({
            behavior: scrollBehavior,
            block: "center",
        });
        trigger.focus({ preventScroll: true });
    }, [scrollBehavior]);

    return useMemo(() => ({
        panelRef,
        triggerRef,
        isDrawerHidden,
        revealPanel,
    }), [panelRef, isDrawerHidden, revealPanel]);
};

export { useTraceDrawer };
export type { UseTraceDrawerReturn };
