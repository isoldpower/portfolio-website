import { useCallback } from "react";

import { HEADER_OFFSET, PIN_SETTINGS, SNAP_SETTINGS } from "../constants.ts";
import { cameraTravelEnd, nearestLanding, pinnedScrollDistance } from "../geometry/journey-geometry.ts";

import type { JourneyStageElements } from "../types.ts";


interface UseJourneyScrollTriggerParams {
    stopCount: number;
}

type UseJourneyScrollTriggerReturn = (stageElements: JourneyStageElements) => ScrollTrigger.Vars;

const useJourneyScrollTrigger = ({ stopCount }: UseJourneyScrollTriggerParams): UseJourneyScrollTriggerReturn => {
    const snapToLanding = useCallback((scrollProgress: number, activeTrigger?: ScrollTrigger): number => {
        const travelEnd = cameraTravelEnd(stopCount);
        const scrollDirection = activeTrigger?.direction ?? 1;

        return nearestLanding(scrollProgress * travelEnd, stopCount, scrollDirection) / travelEnd;
    }, [stopCount]);

    return useCallback((stageElements: JourneyStageElements): ScrollTrigger.Vars => {
        return {
            ...PIN_SETTINGS,
            trigger: stageElements.stageElement,
            start: `top top+=${String(HEADER_OFFSET)}`,
            end: `+=${String(pinnedScrollDistance(stopCount))}`,
            snap: { ...SNAP_SETTINGS, snapTo: snapToLanding },
        };
    }, [stopCount, snapToLanding]);
};

export { useJourneyScrollTrigger };
export type { UseJourneyScrollTriggerParams, UseJourneyScrollTriggerReturn };
