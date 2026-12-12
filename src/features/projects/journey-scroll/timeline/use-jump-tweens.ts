import { useCallback } from "react";

import { gsap } from "@shared/lib/gsap";
import { range } from "@shared/lib/utilities";

import {
    DIG_TWEENS,
    EMERGE_POINT,
    FLOOR_TWEEN,
    HOP_TWEENS,
    RUN_LEG,
    TRAVEL_LENGTH
} from "../constants.ts";
import {
    cameraTravelEnd,
    finishRunDistance,
    jumpEnd,
    jumpStart,
    runDistanceAt,
    stopHoldEnd,
    stopHoldStart
} from "../geometry/journey-geometry.ts";

import type { JourneyTimelineContext, JourneyTweenBuilder, JumpVariableTween } from "../types.ts";


type UseJumpTweensReturn = JourneyTweenBuilder;

const useJumpTweens = (isReducedMotion: boolean): UseJumpTweensReturn => {
    const addCameraRun = useCallback((
        timelineContext: JourneyTimelineContext,
        runStart: number,
        runEnd: number,
        isFirstRun: boolean
    ) => {
        const { timeline, frameElement, stopCount } = timelineContext;

        timeline.fromTo(
            frameElement,
            { "--journey-cam": runDistanceAt(runStart, stopCount) },
            {
                "--journey-cam": runDistanceAt(runEnd, stopCount),
                duration: runEnd - runStart,
                immediateRender: isFirstRun,
            },
            runStart
        );
    }, []);

    const addRun = useCallback((timelineContext: JourneyTimelineContext, jumpIndex: number) => {
        const legStart = jumpStart(jumpIndex);

        addCameraRun(timelineContext, legStart, legStart + RUN_LEG, jumpIndex === 0);
        addCameraRun(timelineContext, legStart + EMERGE_POINT * TRAVEL_LENGTH, jumpEnd(jumpIndex), false);
        if (jumpIndex < timelineContext.stopCount) {
            addCameraRun(timelineContext, stopHoldStart(jumpIndex), stopHoldEnd(jumpIndex), false);
            return;
        }

        addCameraRun(timelineContext, jumpEnd(jumpIndex), cameraTravelEnd(jumpIndex), false);
    }, [addCameraRun]);

    const addJumpVariable = useCallback((
        timelineContext: JourneyTimelineContext,
        jumpIndex: number,
        { variable, from, to, span, ease, isFirst }: JumpVariableTween
    ) => {
        const { timeline, frameElement } = timelineContext;
        const [spanStart, spanEnd] = span;

        timeline.fromTo(
            frameElement,
            { [variable]: from },
            {
                [variable]: to,
                duration: (spanEnd - spanStart) * TRAVEL_LENGTH,
                ease,
                immediateRender: isFirst && jumpIndex === 0,
            },
            jumpStart(jumpIndex) + spanStart * TRAVEL_LENGTH
        );
    }, []);

    const addTunnel = useCallback((timelineContext: JourneyTimelineContext, jumpIndex: number) => {
        addJumpVariable(timelineContext, jumpIndex, {
            ...FLOOR_TWEEN,
            from: FLOOR_TWEEN.from + jumpIndex,
            to: FLOOR_TWEEN.to + jumpIndex,
            ease: isReducedMotion ? "none" : FLOOR_TWEEN.ease,
        });
        DIG_TWEENS.forEach((digTween) => {
            addJumpVariable(timelineContext, jumpIndex, digTween);
        });
    }, [isReducedMotion, addJumpVariable]);

    const addHop = useCallback((timelineContext: JourneyTimelineContext, jumpIndex: number) => {
        HOP_TWEENS.forEach((hopTween) => {
            addJumpVariable(timelineContext, jumpIndex, hopTween);
        });
    }, [addJumpVariable]);

    return useCallback((timelineContext) => {
        gsap.set(timelineContext.frameElement, { "--journey-cam-end": finishRunDistance(timelineContext.stopCount) });
        range(timelineContext.stopCount + 1).forEach((jumpIndex) => {
            addRun(timelineContext, jumpIndex);
            addTunnel(timelineContext, jumpIndex);
            if (!isReducedMotion) {
                addHop(timelineContext, jumpIndex);
            }
        });
    }, [isReducedMotion, addRun, addTunnel, addHop]);
};

export { useJumpTweens };
export type { UseJumpTweensReturn };
