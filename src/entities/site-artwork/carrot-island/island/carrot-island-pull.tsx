import { cn } from "@shared/lib/utilities";

import { GROUND_ROW, PIXEL_SCALE, RABBIT_FRAME, RABBIT_LEFT } from "../constants.ts";
import { ISLAND_ART } from "./island-art.ts";

import type { ButtonHTMLAttributes, CSSProperties, FC } from "react";


type CarrotIslandPullProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type">;

const PULL_STYLE: CSSProperties = {
    left: RABBIT_LEFT * PIXEL_SCALE,
    bottom: (ISLAND_ART.height - GROUND_ROW - RABBIT_FRAME.sink) * PIXEL_SCALE,
    width: RABBIT_FRAME.width * PIXEL_SCALE,
    height: RABBIT_FRAME.height * PIXEL_SCALE,
};

const CarrotIslandPull: FC<CarrotIslandPullProps> = ({ className, style, ...props }) => {
    return (
        <button
            type="button"
            className={cn("absolute cursor-pointer disabled:cursor-default", className)}
            style={{ ...PULL_STYLE, ...style }}
            {...props}
        />
    );
};

CarrotIslandPull.displayName = "CarrotIslandPull";

export { CarrotIslandPull };
export type { CarrotIslandPullProps };
