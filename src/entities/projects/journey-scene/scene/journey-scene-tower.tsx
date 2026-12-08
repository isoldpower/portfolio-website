import { cn } from "@shared/lib/utilities";

import { HEADROOM_FADE, TOWER_TOP } from "../constants.ts";

import type { CSSProperties, FC, ReactNode } from "react";


interface JourneySceneTowerProps {
    floorHeight: number;
    headroom?: number;
    children: ReactNode;
}

const JourneySceneTower: FC<JourneySceneTowerProps> = ({ floorHeight, headroom = 0, children }) => {
    const style = {
        top: TOWER_TOP - headroom,
        height: floorHeight + headroom,
        "--floor-height": floorHeight,
        "--tower-headroom": headroom,
        "--headroom-fade": HEADROOM_FADE,
    } as CSSProperties;

    return (
        <div
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute inset-x-0",
                "[clip-path:inset(calc((1_-_clamp(0,1_-_var(--journey-floor)*var(--headroom-fade),1))*var(--tower-headroom)*1px)_0_0_0)]"
            )}
            style={style}
        >
            <div
                data-journey="tower"
                className={cn(
                    "absolute inset-x-0 bottom-0 h-[calc(var(--floor-height)*1px)]",
                    "[translate:0_round(calc(var(--journey-floor)*var(--floor-height)*-1px),2px)]"
                )}
            >
                {children}
            </div>
        </div>
    );
};

JourneySceneTower.displayName = "JourneySceneTower";

export { JourneySceneTower };
export type { JourneySceneTowerProps };
