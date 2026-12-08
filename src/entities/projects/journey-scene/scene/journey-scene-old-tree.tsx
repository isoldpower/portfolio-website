import { JOURNEY_SPRITES } from "../../visual-map";
import { LAYER_PIXEL_SCALE, OLD_TREE_SPRITE } from "../constants.ts";

import type { CSSProperties, FC } from "react";


interface JourneySceneOldTreeProps {
    holeCenterX: number;
}

const TREE_WIDTH = OLD_TREE_SPRITE.width * LAYER_PIXEL_SCALE;
const TREE_HEIGHT = OLD_TREE_SPRITE.height * LAYER_PIXEL_SCALE;
const HOLE_OFFSET = OLD_TREE_SPRITE.holeColumn * LAYER_PIXEL_SCALE;
const GROUND_SINK = (OLD_TREE_SPRITE.height - OLD_TREE_SPRITE.groundRow) * LAYER_PIXEL_SCALE;

const JourneySceneOldTree: FC<JourneySceneOldTreeProps> = ({ holeCenterX }) => {
    const style: CSSProperties = { left: holeCenterX - HOLE_OFFSET, bottom: -GROUND_SINK };

    return (
        <img
            data-journey="old-tree"
            src={JOURNEY_SPRITES.oldTree}
            alt=""
            width={TREE_WIDTH}
            height={TREE_HEIGHT}
            className="absolute block max-w-none [image-rendering:pixelated]"
            style={style}
        />
    );
};

JourneySceneOldTree.displayName = "JourneySceneOldTree";

export { JourneySceneOldTree };
export type { JourneySceneOldTreeProps };
