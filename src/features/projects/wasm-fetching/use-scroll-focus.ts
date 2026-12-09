import { useCallback, useEffect } from "react";

import { usePreferredScrollBehavior } from "@shared/lib/hooks";


const useScrollFocus = (isFocused: boolean, targetId?: string): void => {
    const scrollBehavior = usePreferredScrollBehavior();

    const scrollToFocus = useCallback((focusTargetId: string) => {
        document.getElementById(focusTargetId)?.scrollIntoView({
            behavior: scrollBehavior,
            block: "center",
        });
    }, [scrollBehavior]);

    useEffect(() => {
        if (isFocused && targetId !== undefined) {
            scrollToFocus(targetId);
        }
    }, [isFocused, targetId, scrollToFocus]);
};

export { useScrollFocus };
