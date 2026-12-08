import { JOURNEY_SPRITES } from "../../visual-map";
import { HOLE_SPRITE, LAYER_PIXEL_SCALE } from "../constants.ts";

import type { CSSProperties, FC } from "react";


type HolePart = "back" | "front";

interface JourneySceneHoleProps {
    centerX: number;
    part: HolePart;
}

const HOLE_WIDTH = HOLE_SPRITE.width * LAYER_PIXEL_SCALE;
const HOLE_HEIGHT = HOLE_SPRITE.height * LAYER_PIXEL_SCALE;
const HOLE_SINK = (HOLE_SPRITE.height - HOLE_SPRITE.groundRow) * LAYER_PIXEL_SCALE;

const PART_SOURCES: Record<HolePart, string> = {
    back: JOURNEY_SPRITES.holeBack,
    front: JOURNEY_SPRITES.holeFront,
};

const JourneySceneHole: FC<JourneySceneHoleProps> = ({ centerX, part }) => {
    const style: CSSProperties = { left: centerX - HOLE_WIDTH / 2, bottom: -HOLE_SINK };

    return (
        <img
            data-journey="hole"
            src={PART_SOURCES[part]}
            alt=""
            width={HOLE_WIDTH}
            height={HOLE_HEIGHT}
            className="absolute block max-w-none [image-rendering:pixelated]"
            style={style}
        />
    );
};

JourneySceneHole.displayName = "JourneySceneHole";

export { JourneySceneHole };
export type { HolePart, JourneySceneHoleProps };
