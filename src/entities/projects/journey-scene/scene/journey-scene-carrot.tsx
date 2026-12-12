import { JOURNEY_SPRITES } from "../../visual-map";
import { LAYER_PIXEL_SCALE, RABBIT_CARROT_SPRITE } from "../constants.ts";

import type { CSSProperties, FC } from "react";


interface JourneySceneCarrotProps {
    rabbitX: number;
}

const { frameWidth, frameHeight, loopFrames, offsetX, offsetY, carrot } = RABBIT_CARROT_SPRITE;

const CARROT_STYLE: CSSProperties = {
    width: carrot.width * LAYER_PIXEL_SCALE,
    height: carrot.height * LAYER_PIXEL_SCALE,
    bottom: (offsetY + frameHeight - carrot.row - carrot.height) * LAYER_PIXEL_SCALE,
    backgroundImage: `url("${JOURNEY_SPRITES.rabbitCarrot}")`,
    backgroundSize: `${String(frameWidth * loopFrames * LAYER_PIXEL_SCALE)}px ${String(frameHeight * LAYER_PIXEL_SCALE)}px`,
    backgroundPosition: `${String(-carrot.column * LAYER_PIXEL_SCALE)}px ${String(-carrot.row * LAYER_PIXEL_SCALE)}px`,
};

const JourneySceneCarrot: FC<JourneySceneCarrotProps> = ({ rabbitX }) => {
    const style = { ...CARROT_STYLE, left: rabbitX + (offsetX + carrot.column) * LAYER_PIXEL_SCALE };

    return (
        <div
            data-journey="carrot"
            className="absolute [image-rendering:pixelated] in-data-[rabbit-pose=carrot]:invisible"
            style={style}
        />
    );
};

JourneySceneCarrot.displayName = "JourneySceneCarrot";

export { JourneySceneCarrot };
export type { JourneySceneCarrotProps };
