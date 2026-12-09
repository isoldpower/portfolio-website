import {useCallback, useMemo} from "react";

import { CARROT_ISLAND_SPRITES, GROUND_ROW, PIXEL_SCALE, RABBIT_FRAME, RABBIT_LEFT } from "../constants.ts";
import { ISLAND_ART } from "./island-art.ts";

import type { CSSProperties } from "react";


interface UseRabbitFrameReturn {
    frameStyle: CSSProperties;
    struggleStyle: CSSProperties;
    pullStyle: CSSProperties;
}

const useRabbitFrame = (): UseRabbitFrameReturn => {
    const frameStep = useMemo(() => RABBIT_FRAME.width * PIXEL_SCALE, []);
    const frameHeight = useMemo(() => RABBIT_FRAME.height * PIXEL_SCALE, []);

    const stripStyle = useCallback((src: string, frameCount: number): CSSProperties => ({
        backgroundImage: `url("${src}")`,
        backgroundSize: `${String(frameStep * frameCount)}px ${String(frameHeight)}px`,
        "--strip-end": `${String(-frameStep * (frameCount - 1))}px`,
        "--strip-loop": `${String(-frameStep * frameCount)}px`,
    } as CSSProperties), []);

    return useMemo(() => ({
        frameStyle: {
            left: RABBIT_LEFT * PIXEL_SCALE,
            bottom: (ISLAND_ART.height - GROUND_ROW - RABBIT_FRAME.sink) * PIXEL_SCALE,
            width: frameStep,
            height: frameHeight,
        },
        struggleStyle: stripStyle(CARROT_ISLAND_SPRITES.struggle, RABBIT_FRAME.struggleFrames),
        pullStyle: stripStyle(CARROT_ISLAND_SPRITES.pull, RABBIT_FRAME.pullFrames),
    }), []);
};

export { useRabbitFrame };
export type { UseRabbitFrameReturn };
