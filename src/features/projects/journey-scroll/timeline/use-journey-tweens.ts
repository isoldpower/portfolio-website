import { useCallback } from "react";

import { cameraTravelEnd } from "../geometry/journey-geometry.ts";
import { useJumpTweens } from "./use-jump-tweens.ts";
import { useOverlayTweens } from "./use-overlay-tweens.ts";
import { usePanelTweens } from "./use-panel-tweens.ts";

import type { JourneyStageElements } from "../types.ts";


interface UseJourneyTweensParams {
    stopCount: number;
    isReducedMotion: boolean;
}

type UseJourneyTweensReturn = (timeline: gsap.core.Timeline, stageElements: JourneyStageElements) => void;

const useJourneyTweens = ({ stopCount, isReducedMotion }: UseJourneyTweensParams): UseJourneyTweensReturn => {
    const addJumpTweens = useJumpTweens(isReducedMotion);
    const addPanelTweens = usePanelTweens();
    const addOverlayTweens = useOverlayTweens();

    return useCallback((timeline, { frameElement, selectElements }) => {
        const timelineContext = {
            timeline,
            frameElement,
            selectElements,
            stopCount,
            travelEnd: cameraTravelEnd(stopCount),
        };

        addJumpTweens(timelineContext);
        addPanelTweens(timelineContext);
        addOverlayTweens(timelineContext);
    }, [stopCount, addJumpTweens, addPanelTweens, addOverlayTweens]);
};

export { useJourneyTweens };
export type { UseJourneyTweensParams, UseJourneyTweensReturn };
