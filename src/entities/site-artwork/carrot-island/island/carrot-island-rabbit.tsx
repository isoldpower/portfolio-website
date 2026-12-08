import { cn } from "@shared/lib/utilities";

import { CARROT_ISLAND_SPRITES, GROUND_ROW, PIXEL_SCALE, RABBIT_FRAME, RABBIT_LEFT } from "../constants.ts";
import { ISLAND_ART } from "./island-art.ts";

import type { CSSProperties, FC } from "react";


type CarrotState = "buried" | "pulled";

interface CarrotIslandRabbitProps {
    carrot: CarrotState;
    label: string;
}

const FRAME_STEP = RABBIT_FRAME.width * PIXEL_SCALE;
const FRAME_HEIGHT = RABBIT_FRAME.height * PIXEL_SCALE;

const FRAME_STYLE: CSSProperties = {
    left: RABBIT_LEFT * PIXEL_SCALE,
    bottom: (ISLAND_ART.height - GROUND_ROW - RABBIT_FRAME.sink) * PIXEL_SCALE,
    width: FRAME_STEP,
    height: FRAME_HEIGHT,
};

const stripStyle = (src: string, frameCount: number): CSSProperties => {
    return {
        backgroundImage: `url("${src}")`,
        backgroundSize: `${String(FRAME_STEP * frameCount)}px ${String(FRAME_HEIGHT)}px`,
        "--strip-end": `${String(-FRAME_STEP * (frameCount - 1))}px`,
        "--strip-loop": `${String(-FRAME_STEP * frameCount)}px`,
    } as CSSProperties;
};

const STRUGGLE_STYLE = stripStyle(CARROT_ISLAND_SPRITES.struggle, RABBIT_FRAME.struggleFrames);
const PULL_STYLE = stripStyle(CARROT_ISLAND_SPRITES.pull, RABBIT_FRAME.pullFrames);

const CarrotIslandRabbit: FC<CarrotIslandRabbitProps> = ({ carrot, label }) => {
    return (
        <div role="img" aria-label={label} className="pointer-events-none absolute -scale-x-100" style={FRAME_STYLE}>
            {carrot === "buried" ? (
                <div
                    className="absolute inset-0 [image-rendering:pixelated] motion-safe:animate-journey-carrot"
                    style={STRUGGLE_STYLE}
                />
            ) : (
                <div
                    className={cn(
                        "absolute inset-0 [image-rendering:pixelated]",
                        "motion-safe:animate-journey-carrot-pull motion-reduce:[background-position-x:var(--strip-end)]"
                    )}
                    style={PULL_STYLE}
                />
            )}
        </div>
    );
};

CarrotIslandRabbit.displayName = "CarrotIslandRabbit";

export { CarrotIslandRabbit };
export type { CarrotIslandRabbitProps, CarrotState };
