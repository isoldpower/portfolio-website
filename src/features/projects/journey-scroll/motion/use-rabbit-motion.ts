import { useCallback, useMemo, useRef } from "react";

import { useTimeout } from "@shared/lib/hooks";
import { isHtmlElement } from "@shared/lib/utilities";

import { RUN_FRAME_WIDTH, RUN_IDLE_MS } from "../constants.ts";
import { useRabbitPose } from "./use-rabbit-pose.ts";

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

interface RabbitElements {
    rabbitElement: HTMLElement | undefined;
    runStripElement: HTMLElement | undefined;
    miniRabbitElement: HTMLElement | undefined;
}

interface CachedRabbitElements {
    selectElements: JourneySelector;
    elements: RabbitElements;
}

interface UseRabbitMotionReturn {
    moveRabbit: (motionFrame: RabbitMotionFrame) => void;
    stopRabbit: () => void;
}

const useRabbitMotion = (): UseRabbitMotionReturn => {
    const { rabbitPoseOf, stripFrameOf, isHopFrameOf, isAirborne } = useRabbitPose();
    const currentPose = useRef<RabbitPose>("idle");
    const idleTimeout = useTimeout();
    const lastRunDistance = useRef<number | null>(null);
    const strideDistance = useRef(0);
    const cachedElements = useRef<CachedRabbitElements | null>(null);

    const stopRabbit = useCallback(() => {
        idleTimeout.cancel();
        currentPose.current = "idle";
        lastRunDistance.current = null;
        strideDistance.current = 0;
        cachedElements.current = null;
    }, [idleTimeout]);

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
        return selectElements(selector).find(isHtmlElement);
    }, []);

    const queryRabbitElements = useCallback((selectElements: JourneySelector): RabbitElements => {
        return {
            rabbitElement: findHtmlElement(selectElements, '[data-journey="rabbit"]'),
            runStripElement: findHtmlElement(selectElements, '[data-journey="rabbit-run"]'),
            miniRabbitElement: findHtmlElement(selectElements, '[data-journey="mini-rabbit"]'),
        };
    }, [findHtmlElement]);

    const findRabbitElements = useCallback((selectElements: JourneySelector): RabbitElements => {
        const cached = cachedElements.current;
        const isCacheFresh = cached?.selectElements === selectElements
            && cached.elements.rabbitElement?.isConnected === true;
        if (isCacheFresh) {
            return cached.elements;
        }

        const elements = queryRabbitElements(selectElements);
        cachedElements.current = { selectElements, elements };
        return elements;
    }, [queryRabbitElements]);

    const applyPose = useCallback((
        frameElement: HTMLElement,
        rabbitElement: HTMLElement | undefined,
        rabbitPose: RabbitPose
    ) => {
        frameElement.dataset.rabbitPose = rabbitPose;
        rabbitElement?.setAttribute("data-pose", rabbitPose);
        currentPose.current = rabbitPose;
    }, []);

    const applyStripFrame = useCallback((runStripElement: HTMLElement | undefined, stripFrame: number) => {
        if (runStripElement) {
            runStripElement.style.backgroundPositionX = `${String(-stripFrame * RUN_FRAME_WIDTH)}px`;
        }
    }, []);

    const applyLanding = useCallback((rabbitElement: HTMLElement | undefined, rabbitPose: RabbitPose) => {
        if (isAirborne(rabbitPose)) {
            rabbitElement?.setAttribute("data-landing", "false");
        }
        if (isAirborne(currentPose.current) && !isAirborne(rabbitPose)) {
            rabbitElement?.setAttribute("data-landing", "true");
        }
    }, [isAirborne]);

    const scheduleRestPose = useCallback((
        frameElement: HTMLElement,
        { rabbitElement, miniRabbitElement }: RabbitElements,
        restPose: RabbitPose
    ) => {
        idleTimeout.schedule(() => {
            if (isAirborne(currentPose.current)) {
                return;
            }

            applyPose(frameElement, rabbitElement, restPose);
            miniRabbitElement?.setAttribute("data-hop", "false");
        }, RUN_IDLE_MS);
    }, [idleTimeout, isAirborne, applyPose]);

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
        const rabbitElements = findRabbitElements(selectElements);
        const { rabbitElement, runStripElement, miniRabbitElement } = rabbitElements;
        const restPose: RabbitPose = isAtFinish ? "carrot" : "idle";
        const rabbitPose = isAnimated ? rabbitPoseOf(activeJump, scrollDirection) : restPose;
        const stripFrame = stripFrameOf(rabbitPose, advanceStride(runDistance));

        frameElement.dataset.direction = scrollDirection < 0 ? "backward" : "forward";
        applyStripFrame(runStripElement, stripFrame);
        applyLanding(rabbitElement, rabbitPose);
        if (!isAtFinish) {
            rabbitElement?.setAttribute("data-carrot", "buried");
        }

        applyPose(frameElement, rabbitElement, rabbitPose);
        miniRabbitElement?.setAttribute("data-hop", String(isHopFrameOf(rabbitPose, stripFrame)));
        scheduleRestPose(frameElement, rabbitElements, restPose);
    }, [
        findRabbitElements,
        rabbitPoseOf,
        stripFrameOf,
        advanceStride,
        applyStripFrame,
        applyLanding,
        applyPose,
        isHopFrameOf,
        scheduleRestPose
    ]);

    return useMemo(() => {
        return { moveRabbit, stopRabbit };
    }, [moveRabbit, stopRabbit]);
};

export { useRabbitMotion };
export type { RabbitMotionFrame, UseRabbitMotionReturn };
