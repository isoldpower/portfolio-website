import { cn } from "@shared/lib/utilities";

import { LAYER_PIXEL_SCALE } from "../constants.ts";

import type { LandmarkSprite } from "../../visual-map";
import type { CSSProperties, FC } from "react";


type LandmarkAnchor = "start" | "end";

interface JourneySceneLandmarkProps {
    sprite: LandmarkSprite;
    x: number;
    anchor?: LandmarkAnchor;
}

const JourneySceneLandmark: FC<JourneySceneLandmarkProps> = ({ sprite, x, anchor = "start" }) => {
    const style: CSSProperties = { left: x };

    return (
        <img
            data-journey="landmark"
            src={sprite.src}
            alt=""
            width={sprite.width * LAYER_PIXEL_SCALE}
            height={sprite.height * LAYER_PIXEL_SCALE}
            className={cn(
                "absolute bottom-0 block max-w-none [image-rendering:pixelated]",
                anchor === "end" && "-translate-x-full"
            )}
            style={style}
        />
    );
};

JourneySceneLandmark.displayName = "JourneySceneLandmark";

export { JourneySceneLandmark };
export type { JourneySceneLandmarkProps, LandmarkAnchor };
