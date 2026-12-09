import { useCallback, useEffect, useRef } from "react";

import { useEventListener, usePrefersReducedMotion } from "@shared/lib/hooks";
import { clamp } from "@shared/lib/utilities";

import {
    ATTACK_RATE,
    HOVER_INTENSITY,
    MAX_FRAME_DELTA,
    MAX_MOTION,
    MOTION_DECAY,
    MOTION_GAIN,
    RELEASE_RATE,
    SETTLE_EPSILON,
} from "./constants.ts";

import type { CursorFieldState } from "./types.ts";
import type { RefObject } from "react";


interface UseCursorTrackingParams {
    canvas: RefObject<HTMLCanvasElement | null>;
    field: RefObject<CursorFieldState>;
}

const useCursorTracking = ({ canvas, field }: UseCursorTrackingParams): void => {
    const isReducedMotion = usePrefersReducedMotion();
    const frameRequest = useRef<number | null>(null);
    const lastTick = useRef(0);
    const hasPointer = useRef(false);

    const locateCursor = useCallback((): boolean => {
        const bounds = canvas.current?.getBoundingClientRect();
        if (!bounds || !hasPointer.current) {
            return false;
        }

        const fieldState = field.current;
        fieldState.localX = fieldState.clientX - bounds.left;
        fieldState.localY = fieldState.clientY - bounds.top;

        return fieldState.localX >= 0
            && fieldState.localY >= 0
            && fieldState.localX <= bounds.width
            && fieldState.localY <= bounds.height;
    }, [canvas, field]);

    const easeIntensity = useCallback((isInside: boolean, frameDelta: number) => {
        const fieldState = field.current;
        const motionShare = Math.min(1, Math.hypot(fieldState.motionX, fieldState.motionY) / MAX_MOTION);
        const targetIntensity = isInside ? HOVER_INTENSITY + (1 - HOVER_INTENSITY) * motionShare : 0;
        const easeRate = targetIntensity > fieldState.intensity ? ATTACK_RATE : RELEASE_RATE;

        fieldState.intensity += (targetIntensity - fieldState.intensity) * (1 - Math.exp(-easeRate * frameDelta));
    }, [field]);

    const decayMotion = useCallback((frameDelta: number) => {
        const fieldState = field.current;
        const motionFade = Math.exp(-MOTION_DECAY * frameDelta);

        fieldState.motionX *= motionFade;
        fieldState.motionY *= motionFade;
    }, [field]);

    const settleField = useCallback((isInside: boolean): boolean => {
        const fieldState = field.current;
        if (isInside || fieldState.intensity >= SETTLE_EPSILON) {
            return false;
        }

        fieldState.intensity = 0;
        return true;
    }, [field]);

    const tick = useCallback((now: number) => {
        const frameDelta = Math.min(MAX_FRAME_DELTA, (now - lastTick.current) / 1000);
        const isInside = locateCursor();

        lastTick.current = now;
        easeIntensity(isInside, frameDelta);
        decayMotion(frameDelta);

        frameRequest.current = settleField(isInside) ? null : requestAnimationFrame(tick);
    }, [locateCursor, easeIntensity, decayMotion, settleField]);

    const startTicking = useCallback(() => {
        if (frameRequest.current === null && locateCursor()) {
            lastTick.current = performance.now();
            frameRequest.current = requestAnimationFrame(tick);
        }
    }, [locateCursor, tick]);

    const stopTicking = useCallback(() => {
        if (frameRequest.current !== null) {
            cancelAnimationFrame(frameRequest.current);
        }

        frameRequest.current = null;
        field.current.intensity = 0;
    }, [field]);

    const handlePointerMove = useCallback((event: PointerEvent) => {
        const fieldState = field.current;

        hasPointer.current = true;
        fieldState.clientX = event.clientX;
        fieldState.clientY = event.clientY;
        fieldState.motionX = clamp(fieldState.motionX + event.movementX * MOTION_GAIN, -MAX_MOTION, MAX_MOTION);
        fieldState.motionY = clamp(fieldState.motionY + event.movementY * MOTION_GAIN, -MAX_MOTION, MAX_MOTION);
        startTicking();
    }, [field, startTicking]);

    const handlePointerLeave = useCallback(() => {
        hasPointer.current = false;
    }, []);

    const documentTarget = useCallback((): EventTarget => {
        return document.documentElement;
    }, []);

    useEventListener("pointermove", handlePointerMove, { isEnabled: !isReducedMotion, isPassive: true });
    useEventListener("pointerleave", handlePointerLeave, { isEnabled: !isReducedMotion, target: documentTarget });

    useEffect(() => {
        return stopTicking;
    }, [stopTicking]);
};

export { useCursorTracking };
export type { UseCursorTrackingParams };
