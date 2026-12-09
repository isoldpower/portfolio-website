import { useCallback, useRef } from "react";

import { FIELD_PUSH, FIELD_RADIUS, RESTING_FIELD } from "./constants.ts";
import { useCursorTracking } from "./use-cursor-tracking.ts";

import type { CursorFieldState } from "./types.ts";
import type { CellArranger } from "@shared/lib/types";
import type { RefObject } from "react";


interface UseCursorFieldParams {
    canvas: RefObject<HTMLCanvasElement | null>;
}

const useCursorField = ({ canvas }: UseCursorFieldParams): CellArranger => {
    const field = useRef<CursorFieldState>({ ...RESTING_FIELD });

    useCursorTracking({ canvas, field });

    return useCallback((_restingX, _restingY, _canvasWidth, _canvasHeight, placement) => {
        const fieldState = field.current;
        if (fieldState.intensity <= 0) {
            return;
        }

        const deltaX = placement.x - fieldState.localX;
        const deltaY = placement.y - fieldState.localY;
        const distance = Math.hypot(deltaX, deltaY);
        if (distance >= FIELD_RADIUS) {
            return;
        }

        const falloff = Math.pow(1 - distance / FIELD_RADIUS, 2) * fieldState.intensity;
        const push = (FIELD_PUSH * falloff) / (distance || 1);

        placement.x += deltaX * push;
        placement.y += deltaY * push;
    }, []);
};

export { useCursorField };
export type { UseCursorFieldParams };
