import { cn } from "@shared/lib/utilities";
import { PixelSprite } from "@shared/ui-toolkit/pixel-sprite";

import { GROUND_ROW, PIXEL_SCALE, RABBIT_FRAME } from "../constants.ts";
import { ISLAND_ART } from "./island-art.ts";

import type { CSSProperties, FC, HTMLAttributes } from "react";


type CarrotIslandStageProps = HTMLAttributes<HTMLDivElement>;

const STAGE_STYLE: CSSProperties = {
    width: ISLAND_ART.width * PIXEL_SCALE,
    paddingTop: (RABBIT_FRAME.height - RABBIT_FRAME.sink - GROUND_ROW) * PIXEL_SCALE,
};

const CarrotIslandStage: FC<CarrotIslandStageProps> = ({ className, style, children, ...props }) => {
    return (
        <div
            className={cn("relative motion-safe:animate-callout-bob", className)}
            style={{ ...STAGE_STYLE, ...style }}
            {...props}
        >
            <PixelSprite art={ISLAND_ART} className="block" />
            {children}
        </div>
    );
};

CarrotIslandStage.displayName = "CarrotIslandStage";

export { CarrotIslandStage };
export type { CarrotIslandStageProps };
