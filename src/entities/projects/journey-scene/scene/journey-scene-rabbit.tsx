import { cn } from "@shared/lib/utilities";

import { JOURNEY_SPRITES } from "../../visual-map";

import type { CSSProperties, FC } from "react";


interface JourneySceneRabbitProps {
    label: string;
    hopHeight: number;
    digDepth: number;
    className?: string;
}

const RUN_STRIP_STYLE: CSSProperties = { backgroundImage: `url("${JOURNEY_SPRITES.rabbitRun}")` };

const JourneySceneRabbit: FC<JourneySceneRabbitProps> = ({ label, hopHeight, digDepth, className }) => {
    const style = { "--hop-height": hopHeight, "--dig-depth": digDepth } as CSSProperties;

    return (
        <div className={cn("pointer-events-none absolute inset-x-0 top-0 bottom-20 overflow-hidden", className)}>
            <div
                data-journey="rabbit"
                data-pose="idle"
                data-landing="false"
                role="img"
                aria-label={label}
                className={cn(
                    "group/rabbit absolute bottom-2.5 h-20 w-24 origin-bottom",
                    "left-[calc(22%_+_var(--journey-center)*(28%_-_48px))]",
                    "in-data-[direction=backward]:-scale-x-100",
                    "[translate:0_round(calc(var(--journey-dig)*var(--dig-depth)*1px_-_var(--journey-hop)*var(--hop-height)*1px),2px)]",
                    "motion-safe:data-[landing=true]:animate-journey-land"
                )}
                style={style}
            >
                <div
                    data-journey="rabbit-run"
                    className={cn(
                        "absolute inset-0 block bg-size-[576px_80px] [image-rendering:pixelated]",
                        "group-data-[pose=idle]/rabbit:hidden"
                    )}
                    style={RUN_STRIP_STYLE}
                />
                <img
                    src={JOURNEY_SPRITES.rabbitIdle}
                    alt=""
                    width={70}
                    height={64}
                    className={cn(
                        "absolute bottom-0 left-3 hidden [image-rendering:pixelated]",
                        "group-data-[pose=idle]/rabbit:block"
                    )}
                />
            </div>
        </div>
    );
};

JourneySceneRabbit.displayName = "JourneySceneRabbit";

export { JourneySceneRabbit };
export type { JourneySceneRabbitProps };
