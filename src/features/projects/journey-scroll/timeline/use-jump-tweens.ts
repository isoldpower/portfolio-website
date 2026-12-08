import { useCallback } from "react";

import {
    APEX_POINT,
    BURROW_POINT,
    DIVE_EASE,
    EMERGE_EASE,
    EMERGE_POINT,
    HOP_RISE_EASE,
    LEAP_APEX_POINT,
    TAKEOFF_POINT,
    TRAVEL_LENGTH,
    TUNNEL_EASE
} from "../constants.ts";
import { cameraTravelEnd, jumpEnd, jumpStart, runDistanceAt, stopHoldEnd, stopHoldStart } from "../geometry/journey-geometry.ts";

import type { JourneyTimelineContext, JourneyTweenBuilder } from "../types.ts";


interface JumpVariableTween {
    variable: string;
    from: number;
    to: number;
    span: readonly [number, number];
    ease: string;
    isFirst: boolean;
}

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

        addCameraRun(timelineContext, legStart, legStart + BURROW_POINT * TRAVEL_LENGTH, jumpIndex === 0);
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
            variable: "--journey-floor",
            from: jumpIndex,
            to: jumpIndex + 1,
            span: [BURROW_POINT, EMERGE_POINT],
            ease: isReducedMotion ? "none" : TUNNEL_EASE,
            isFirst: true,
        });
        addJumpVariable(timelineContext, jumpIndex, {
            variable: "--journey-dig",
            from: 0,
            to: 1,
            span: [APEX_POINT, BURROW_POINT],
            ease: DIVE_EASE,
            isFirst: true,
        });
        addJumpVariable(timelineContext, jumpIndex, {
            variable: "--journey-dig",
            from: 1,
            to: 0,
            span: [EMERGE_POINT, LEAP_APEX_POINT],
            ease: EMERGE_EASE,
            isFirst: false,
        });
    }, [isReducedMotion, addJumpVariable]);

    const addHop = useCallback((timelineContext: JourneyTimelineContext, jumpIndex: number) => {
        addJumpVariable(timelineContext, jumpIndex, {
            variable: "--journey-hop",
            from: 0,
            to: 1,
            span: [TAKEOFF_POINT, APEX_POINT],
            ease: HOP_RISE_EASE,
            isFirst: true,
        });
        addJumpVariable(timelineContext, jumpIndex, {
            variable: "--journey-hop",
            from: 1,
            to: 0,
            span: [APEX_POINT, BURROW_POINT],
            ease: DIVE_EASE,
            isFirst: false,
        });
        addJumpVariable(timelineContext, jumpIndex, {
            variable: "--journey-hop",
            from: 0,
            to: 1,
            span: [EMERGE_POINT, LEAP_APEX_POINT],
            ease: HOP_RISE_EASE,
            isFirst: false,
        });
        addJumpVariable(timelineContext, jumpIndex, {
            variable: "--journey-hop",
            from: 1,
            to: 0,
            span: [LEAP_APEX_POINT, 1],
            ease: DIVE_EASE,
            isFirst: false,
        });
    }, [addJumpVariable]);

    return useCallback((timelineContext) => {
        Array.from({ length: timelineContext.stopCount + 1 }, (_, jumpIndex) => {
            return jumpIndex;
        }).forEach((jumpIndex) => {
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
