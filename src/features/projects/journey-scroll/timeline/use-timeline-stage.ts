import { useCallback } from "react";

import { isHtmlElement } from "@shared/lib/utilities";
import { gsap } from "@shared/lib/gsap";

import type { JourneySelector, JourneyStageElements } from "../types.ts";
import type { RefObject } from "react";


type UseTimelineStageReturn = () => JourneyStageElements | null;

const useTimelineStage = (stageRef: RefObject<HTMLElement | null>): UseTimelineStageReturn => {
    const findFrameElement = useCallback((selectElements: JourneySelector): HTMLElement | undefined => {
        return selectElements('[data-journey="frame"]').find(isHtmlElement);
    }, []);

    return useCallback((): JourneyStageElements | null => {
        const stageElement = stageRef.current;
        if (!stageElement) {
            return null;
        }

        const selectElements = gsap.utils.selector(stageElement);
        const frameElement = findFrameElement(selectElements);

        return frameElement ? { stageElement, frameElement, selectElements } : null;
    }, [stageRef, findFrameElement]);
};

export { useTimelineStage };
export type { UseTimelineStageReturn };
