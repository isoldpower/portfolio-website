import { useCallback, useMemo, useRef } from "react";

import {
    APEX_POINT,
    EMERGE_POINT,
    FALL_FRAME,
    HOP_CYCLE,
    HOP_FRAME,
    LEAP_APEX_POINT,
    RISE_FRAME,
    RUN_FRAME_COUNT,
    RUN_FRAME_LENGTH,
    RUN_FRAME_WIDTH,
    RUN_IDLE_MS,
    TAKEOFF_POINT
} from "../constants.ts";

import type { JourneySelector, JumpState, RabbitPose } from "../types.ts";


interface RabbitMotionFrame {
    frameElement: HTMLElement;
    selectElements: JourneySelector;
    activeJump: JumpState | null;
    runDistance: number;
    scrollDirection: number;
    isAtFinish: boolean;
    isAnimated: boolean;
}

interface UseRabbitMotionReturn {
    moveRabbit: (motionFrame: RabbitMotionFrame) => void;
    stopRabbit: () => void;
}

const useRabbitMotion = (): UseRabbitMotionReturn => {
    const currentPose = useRef<RabbitPose>("idle");
    const idleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const lastRunDistance = useRef<number | null>(null);
    const strideDistance = useRef(0);

    const stopRabbit = useCallback(() => {
        clearTimeout(idleTimer.current);
        currentPose.current = "idle";
        lastRunDistance.current = null;
        strideDistance.current = 0;
    }, []);

    const advanceStride = useCallback((runDistance: number): number => {
        const previousRunDistance = lastRunDistance.current ?? runDistance;

        strideDistance.current += Math.abs(runDistance - previousRunDistance);
        lastRunDistance.current = runDistance;
        return strideDistance.current;
    }, []);

    const findHtmlElement = useCallback((
        selectElements: JourneySelector,
        selector: string
    ): HTMLElement | undefined => {
        return selectElements(selector).find((candidateElement): candidateElement is HTMLElement => {
            return candidateElement instanceof HTMLElement;
        });
    }, []);

    const rabbitPoseOf = useCallback((activeJump: JumpState | null, scrollDirection: number): RabbitPose => {
        if (!activeJump || activeJump.progress < TAKEOFF_POINT) {
            return "run";
        }

        const isLeapRise = activeJump.progress >= EMERGE_POINT && activeJump.progress < LEAP_APEX_POINT;
        const isUpwardSegment = activeJump.progress < APEX_POINT || isLeapRise;
        const isRising = isUpwardSegment === (scrollDirection >= 0);
        return isRising ? "rise" : "fall";
    }, []);

    const stripFrameOf = useCallback((rabbitPose: RabbitPose, stride: number): number => {
        if (rabbitPose === "rise") {
            return RISE_FRAME;
        }
        if (rabbitPose === "fall") {
            return FALL_FRAME;
        }

        return Math.floor(stride / RUN_FRAME_LENGTH) % RUN_FRAME_COUNT;
    }, []);

    const isAirborne = useCallback((rabbitPose: RabbitPose): boolean => {
        return rabbitPose === "rise" || rabbitPose === "fall";
    }, []);

    const applyPose = useCallback((
        frameElement: HTMLElement,
        rabbitElement: HTMLElement | undefined,
        rabbitPose: RabbitPose
    ) => {
        frameElement.dataset.rabbitPose = rabbitPose;
        rabbitElement?.setAttribute("data-pose", rabbitPose);
        currentPose.current = rabbitPose;
    }, []);

    const scheduleRestPose = useCallback((
        frameElement: HTMLElement,
        rabbitElement: HTMLElement | undefined,
        miniRabbitElement: HTMLElement | undefined,
        restPose: RabbitPose
    ) => {
        clearTimeout(idleTimer.current);
        idleTimer.current = setTimeout(() => {
            if (isAirborne(currentPose.current)) {
                return;
            }

            applyPose(frameElement, rabbitElement, restPose);
            miniRabbitElement?.setAttribute("data-hop", "false");
        }, RUN_IDLE_MS);
    }, [isAirborne, applyPose]);

    const moveRabbit = useCallback((motionFrame: RabbitMotionFrame) => {
        const {
            frameElement,
            selectElements,
            activeJump,
            runDistance,
            scrollDirection,
            isAtFinish,
            isAnimated
        } = motionFrame;
        const rabbitElement = findHtmlElement(selectElements, '[data-journey="rabbit"]');
        const runStripElement = findHtmlElement(selectElements, '[data-journey="rabbit-run"]');
        const miniRabbitElement = findHtmlElement(selectElements, '[data-journey="mini-rabbit"]');
        const restPose: RabbitPose = isAtFinish ? "carrot" : "idle";
        const rabbitPose = isAnimated ? rabbitPoseOf(activeJump, scrollDirection) : restPose;
        const stripFrame = stripFrameOf(rabbitPose, advanceStride(runDistance));
        const isHopFrame = rabbitPose === "run" ? stripFrame % HOP_CYCLE === HOP_FRAME : isAirborne(rabbitPose);
        const hasLanded = isAirborne(currentPose.current) && !isAirborne(rabbitPose);

        frameElement.dataset.direction = scrollDirection < 0 ? "backward" : "forward";
        if (runStripElement) {
            runStripElement.style.backgroundPositionX = `${String(-stripFrame * RUN_FRAME_WIDTH)}px`;
        }
        if (isAirborne(rabbitPose)) {
            rabbitElement?.setAttribute("data-landing", "false");
        }
        if (hasLanded) {
            rabbitElement?.setAttribute("data-landing", "true");
        }
        if (!isAtFinish) {
            rabbitElement?.setAttribute("data-carrot", "buried");
        }

        applyPose(frameElement, rabbitElement, rabbitPose);
        miniRabbitElement?.setAttribute("data-hop", String(isHopFrame));
        scheduleRestPose(frameElement, rabbitElement, miniRabbitElement, restPose);
    }, [findHtmlElement, rabbitPoseOf, stripFrameOf, advanceStride, isAirborne, applyPose, scheduleRestPose]);

    return useMemo(() => {
        return { moveRabbit, stopRabbit };
    }, [moveRabbit, stopRabbit]);
};

export { useRabbitMotion };
export type { RabbitMotionFrame, UseRabbitMotionReturn };
