import { useCallback, useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";

import { ScrollTrigger } from "@shared/lib/gsap";

import { ANCHOR_HOLD_MS, ANCHOR_RELEASE_EVENTS } from "./constants.ts";


const useHashAnchoring = (): void => {
    const anchorId = useRouterState({ select: (routerState) => routerState.location.hash });
    const isFirstAnchorRef = useRef(true);

    const alignToAnchor = useCallback((anchorElement: HTMLElement) => {
        anchorElement.scrollIntoView({ block: "start", behavior: "instant" });
    }, []);

    const holdAnchor = useCallback((anchorElement: HTMLElement) => {
        let lastPageHeight = document.body.scrollHeight;

        const realignOnGrowth = () => {
            const pageHeight = document.body.scrollHeight;
            if (pageHeight !== lastPageHeight) {
                lastPageHeight = pageHeight;
                alignToAnchor(anchorElement);
            }
        };

        const realignAfterRefresh = () => {
            lastPageHeight = document.body.scrollHeight;
            alignToAnchor(anchorElement);
        };

        const heightObserver = new ResizeObserver(realignOnGrowth);
        heightObserver.observe(document.body);
        ScrollTrigger.addEventListener("refresh", realignAfterRefresh);

        const releaseAnchor = () => {
            heightObserver.disconnect();
            ScrollTrigger.removeEventListener("refresh", realignAfterRefresh);
            window.clearTimeout(releaseTimer);
            ANCHOR_RELEASE_EVENTS.forEach((eventType) => {
                window.removeEventListener(eventType, releaseAnchor);
            });
        };

        const releaseTimer = window.setTimeout(releaseAnchor, ANCHOR_HOLD_MS);
        ANCHOR_RELEASE_EVENTS.forEach((eventType) => {
            window.addEventListener(eventType, releaseAnchor, { passive: true });
        });

        return releaseAnchor;
    }, [alignToAnchor]);

    useEffect(() => {
        const anchorElement = anchorId ? document.getElementById(anchorId) : null;
        if (!anchorElement) {
            return undefined;
        }

        if (isFirstAnchorRef.current) {
            isFirstAnchorRef.current = false;
            alignToAnchor(anchorElement);
        }

        return holdAnchor(anchorElement);
    }, [anchorId, alignToAnchor, holdAnchor]);
};

export { useHashAnchoring };
