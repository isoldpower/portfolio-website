import { useCallback, useRef } from "react";

import { gsap, ScrollTrigger, useGSAP } from "@shared/lib/gsap";

import { TIMELINE_DEFAULTS } from "../constants.ts";
import { useJourneyScrollTrigger } from "./use-journey-scroll-trigger.ts";
import { useJourneyTweens } from "./use-journey-tweens.ts";
import { useTimelineStage } from "./use-timeline-stage.ts";

import type { JourneyScrollFrame, JourneyStageElements } from "../types.ts";
import type { RefObject } from "react";


interface UseJourneyTimelineParams {
    stageRef: RefObject<HTMLElement | null>;
    stopCount: number;
    isReducedMotion: boolean;
    onScroll: (scrollFrame: JourneyScrollFrame) => void;
    onTeardown: () => void;
}

type UseJourneyTimelineReturn = RefObject<ScrollTrigger | null>;

const useJourneyTimeline = ({
    stageRef,
    stopCount,
    isReducedMotion,
    onScroll,
    onTeardown
}: UseJourneyTimelineParams): UseJourneyTimelineReturn => {
    const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
    const findStageElements = useTimelineStage(stageRef);
    const scrollTriggerOf = useJourneyScrollTrigger({ stopCount, onScroll });
    const addJourneyTweens = useJourneyTweens({ stopCount, isReducedMotion });

    const buildTimeline = useCallback((stageElements: JourneyStageElements): gsap.core.Timeline => {
        const journeyTimeline = gsap.timeline({
            defaults: TIMELINE_DEFAULTS,
            scrollTrigger: scrollTriggerOf(stageElements),
        });

        addJourneyTweens(journeyTimeline, stageElements);
        return journeyTimeline;
    }, [scrollTriggerOf, addJourneyTweens]);

    const refreshAfterFonts = useCallback(() => {
        void document.fonts.ready.then(() => {
            ScrollTrigger.refresh();
        });
    }, []);

    const releaseTimeline = useCallback(() => {
        onTeardown();
        scrollTriggerRef.current = null;
    }, [onTeardown]);

    useGSAP(() => {
        const stageElements = stopCount > 0 ? findStageElements() : null;
        if (stageElements) {
            scrollTriggerRef.current = buildTimeline(stageElements).scrollTrigger ?? null;
            refreshAfterFonts();

            return releaseTimeline;
        }

        return undefined;
    }, {
        scope: stageRef,
        dependencies: [
            stopCount,
            findStageElements,
            buildTimeline,
            refreshAfterFonts,
            releaseTimeline
        ]
    });

    return scrollTriggerRef;
};

export { useJourneyTimeline };
export type { UseJourneyTimelineParams, UseJourneyTimelineReturn };
