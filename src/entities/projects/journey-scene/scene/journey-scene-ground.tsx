import { cn } from "@shared/lib/utilities";

import { JOURNEY_LAYERS, JOURNEY_SPRITES } from "../../visual-map";
import { LAYER_PIXEL_SCALE, LAYER_TILE_WIDTH, LEDGE_HEIGHT } from "../constants.ts";

import type { CSSProperties, FC } from "react";


type JourneySceneGroundProps = Record<string, never>;

const TILE_HEIGHT = JOURNEY_LAYERS.ground.height * LAYER_PIXEL_SCALE;

const LEDGE_STYLE: CSSProperties = { height: LEDGE_HEIGHT };

const TILE_STYLE: CSSProperties = {
    height: TILE_HEIGHT,
    backgroundImage: `url("${JOURNEY_SPRITES.ground}")`,
    backgroundSize: `${String(LAYER_TILE_WIDTH)}px ${String(TILE_HEIGHT)}px`,
};

const JourneySceneGround: FC<JourneySceneGroundProps> = () => {
    return (
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0" style={LEDGE_STYLE}>
            <svg
                aria-hidden="true"
                viewBox="0 0 1200 2"
                preserveAspectRatio="none"
                shapeRendering="crispEdges"
                className="absolute top-0 left-0 h-0.5 w-full"
            >
                <path d="M0 1H1200" stroke="currentColor" strokeWidth="2" />
            </svg>
            <div
                className={cn(
                    "absolute inset-x-0 bottom-0 bg-repeat-x [image-rendering:pixelated]",
                    "[background-position-x:round(calc(var(--journey-cam)*-1px),2px)]"
                )}
                style={TILE_STYLE}
            />
        </div>
    );
};

JourneySceneGround.displayName = "JourneySceneGround";

export { JourneySceneGround };
export type { JourneySceneGroundProps };
