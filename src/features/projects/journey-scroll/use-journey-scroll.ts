import { useCallback, useMemo } from "react";

import { usePrefersReducedMotion } from "@shared/lib/hooks";

import { FINISH_TOLERANCE } from "./constants.ts";

import { cameraTravelEnd, jumpAt, runDistanceAt } from "./geometry/journey-geometry.ts";
import { useRabbitMotion } from "./motion/use-rabbit-motion.ts";
import { useJourneyJump } from "./navigation/use-journey-jump.ts";
import { useJourneyKeys } from "./navigation/use-journey-keys.ts";
import { useJourneyState } from "./state/use-journey-state.ts";
import { useJourneyTimeline } from "./timeline/use-journey-timeline.ts";

import type { JourneyScrollFrame, JourneyState } from "./types.ts";
import type { RefObject } from "react";


interface UseJourneyScrollParams {
    stageRef: RefObject<HTMLElement | null>;
    stopCount: number;
}

interface UseJourneyScrollReturn {
    journeyState: JourneyState;
    jumpToStop: (stopIndex: number) => void;
}

const useJourneyScroll = ({ stageRef, stopCount }: UseJourneyScrollParams): UseJourneyScrollReturn => {
    const isReducedMotion = usePrefersReducedMotion();
    const { journeyState, syncJourneyState } = useJourneyState(stopCount);
    const { moveRabbit, stopRabbit } = useRabbitMotion();

    const handleScroll = useCallback((scrollFrame: JourneyScrollFrame) => {
        const { frameElement, selectElements, scrollProgress, scrollDirection } = scrollFrame;
        const travelEnd = cameraTravelEnd(stopCount);
        const cameraPosition = scrollProgress * travelEnd;

        syncJourneyState(cameraPosition);
        moveRabbit({
            frameElement,
            selectElements,
            activeJump: jumpAt(cameraPosition, stopCount),
            runDistance: runDistanceAt(cameraPosition, stopCount),
            scrollDirection,
            isAtFinish: cameraPosition >= travelEnd - FINISH_TOLERANCE,
            isAnimated: !isReducedMotion,
        });
    }, [stopCount, isReducedMotion, syncJourneyState, moveRabbit]);

    const scrollTriggerRef = useJourneyTimeline({
        stageRef,
        stopCount,
        isReducedMotion,
        onScroll: handleScroll,
        onTeardown: stopRabbit,
    });
    const jumpToStop = useJourneyJump({ scrollTriggerRef, stopCount });

    useJourneyKeys({ scrollTriggerRef, stopCount });

    return useMemo(() => {
        return { journeyState, jumpToStop };
    }, [journeyState, jumpToStop]);
};

export { useJourneyScroll };
export type { UseJourneyScrollParams, UseJourneyScrollReturn };
