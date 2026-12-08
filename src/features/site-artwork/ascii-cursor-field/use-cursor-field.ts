import { useCallback, useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@shared/lib/hooks";

import {
    ATTACK_RATE,
    MOTION_DECAY,
    MOTION_GAIN,
    FIELD_PUSH,
    FIELD_RADIUS,
    HOVER_INTENSITY,
    MAX_MOTION,
    MAX_FRAME_DELTA,
    RELEASE_RATE,
    SETTLE_EPSILON,
} from "./constants.ts";

import type { CellArranger } from "@shared/lib/types";
import type { RefObject } from "react";


interface UseCursorFieldParams {
    canvas: RefObject<HTMLCanvasElement | null>;
}

interface CursorFieldState {
    clientX: number;
    clientY: number;
    localX: number;
    localY: number;
    motionX: number;
    motionY: number;
    intensity: number;
}

const useCursorField = ({ canvas }: UseCursorFieldParams): CellArranger => {
    const isReducedMotion = usePrefersReducedMotion();
    const field = useRef<CursorFieldState>({
        clientX: 0,
        clientY: 0,
        localX: 0,
        localY: 0,
        motionX: 0,
        motionY: 0,
        intensity: 0,
    });

    useEffect(() => {
        if (isReducedMotion) {
            return undefined;
        }

        const state = field.current;
        let frame: number | null = null;
        let lastTick = 0;
        let hasPointer = false;

        const clampMotion = (value: number): number => {
            return Math.max(-MAX_MOTION, Math.min(MAX_MOTION, value));
        };

        const locate = (): boolean => {
            const bounds = canvas.current?.getBoundingClientRect();
            if (!bounds || !hasPointer) {
                return false;
            }

            state.localX = state.clientX - bounds.left;
            state.localY = state.clientY - bounds.top;
            return state.localX >= 0 && state.localY >= 0 && state.localX <= bounds.width && state.localY <= bounds.height;
        };

        const tick = (now: number) => {
            const delta = Math.min(MAX_FRAME_DELTA, (now - lastTick) / 1000);
            lastTick = now;

            const isInside = locate();
            const motionShare = Math.min(1, Math.hypot(state.motionX, state.motionY) / MAX_MOTION);
            const target = isInside ? HOVER_INTENSITY + (1 - HOVER_INTENSITY) * motionShare : 0;
            const rate = target > state.intensity ? ATTACK_RATE : RELEASE_RATE;
            const motionFade = Math.exp(-MOTION_DECAY * delta);

            state.intensity += (target - state.intensity) * (1 - Math.exp(-rate * delta));
            state.motionX *= motionFade;
            state.motionY *= motionFade;

            if (!isInside && state.intensity < SETTLE_EPSILON) {
                state.intensity = 0;
                frame = null;
                return;
            }

            frame = requestAnimationFrame(tick);
        };

        const handlePointerMove = (event: PointerEvent) => {
            hasPointer = true;
            state.clientX = event.clientX;
            state.clientY = event.clientY;
            state.motionX = clampMotion(state.motionX + event.movementX * MOTION_GAIN);
            state.motionY = clampMotion(state.motionY + event.movementY * MOTION_GAIN);

            if (frame === null && locate()) {
                lastTick = performance.now();
                frame = requestAnimationFrame(tick);
            }
        };

        const handlePointerLeave = () => {
            hasPointer = false;
        };

        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", handlePointerLeave);

        return () => {
            window.removeEventListener("pointermove", handlePointerMove);
            document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
            if (frame !== null) {
                cancelAnimationFrame(frame);
            }
            state.intensity = 0;
        };
    }, [canvas, isReducedMotion]);

    return useCallback((_restingX, _restingY, _canvasWidth, _canvasHeight, placement) => {
        const state = field.current;
        if (state.intensity <= 0) {
            return;
        }

        const deltaX = placement.x - state.localX;
        const deltaY = placement.y - state.localY;
        const distance = Math.hypot(deltaX, deltaY);
        if (distance >= FIELD_RADIUS) {
            return;
        }

        const falloff = Math.pow(1 - distance / FIELD_RADIUS, 2) * state.intensity;
        const push = (FIELD_PUSH * falloff) / (distance || 1);

        placement.x += deltaX * push;
        placement.y += deltaY * push;
    }, []);
};

export { useCursorField };
export type { UseCursorFieldParams };
