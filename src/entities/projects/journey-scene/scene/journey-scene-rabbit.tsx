import { cn } from "@shared/lib/utilities";

import { JOURNEY_SPRITES } from "../../visual-map";
import { LAYER_PIXEL_SCALE, RABBIT_CARROT_SPRITE } from "../constants.ts";

import type { CSSProperties, FC } from "react";


interface JourneySceneRabbitProps {
    label: string;
    pullLabel: string;
    hopHeight: number;
    digDepth: number;
    onPull: () => void;
    className?: string;
}

const { frameWidth, frameHeight, loopFrames, pullFrames, offsetX, offsetY } = RABBIT_CARROT_SPRITE;

const RUN_STRIP_STYLE: CSSProperties = { backgroundImage: `url("${JOURNEY_SPRITES.rabbitRun}")` };

const carrotStripStyle = (src: string, frameCount: number): CSSProperties => {
    const frameStep = frameWidth * LAYER_PIXEL_SCALE;

    return {
        left: offsetX * LAYER_PIXEL_SCALE,
        bottom: offsetY * LAYER_PIXEL_SCALE,
        width: frameStep,
        height: frameHeight * LAYER_PIXEL_SCALE,
        backgroundImage: `url("${src}")`,
        backgroundSize: `${String(frameStep * frameCount)}px ${String(frameHeight * LAYER_PIXEL_SCALE)}px`,
        "--strip-end": `${String(-frameStep * (frameCount - 1))}px`,
        "--strip-loop": `${String(-frameStep * frameCount)}px`,
    } as CSSProperties;
};

const CARROT_LOOP_STYLE = carrotStripStyle(JOURNEY_SPRITES.rabbitCarrot, loopFrames);
const CARROT_PULL_STYLE = carrotStripStyle(JOURNEY_SPRITES.rabbitCarrotSuccess, pullFrames);

const JourneySceneRabbit: FC<JourneySceneRabbitProps> = ({ label, pullLabel, hopHeight, digDepth, onPull, className }) => {
    const style = { "--hop-height": hopHeight, "--dig-depth": digDepth } as CSSProperties;

    return (
        <div className={cn("pointer-events-none absolute inset-x-0 top-0 bottom-20 overflow-hidden", className)}>
            <div
                data-journey="rabbit"
                data-pose="idle"
                data-landing="false"
                data-carrot="buried"
                role="img"
                aria-label={label}
                className={cn(
                    "peer/rabbit group/rabbit absolute bottom-2.5 left-[calc(22%_+_round(var(--journey-lead),2px))] h-20 w-24 origin-bottom",
                    "in-data-[direction=backward]:not-data-[pose=carrot]:-scale-x-100",
                    "[translate:0_round(calc(var(--journey-dig)*var(--dig-depth)*1px_-_var(--journey-hop)*var(--hop-height)*1px),2px)]",
                    "motion-safe:data-[landing=true]:animate-journey-land"
                )}
                style={style}
            >
                <div
                    data-journey="rabbit-run"
                    className={cn(
                        "absolute inset-0 block bg-size-[576px_80px] [image-rendering:pixelated]",
                        "group-data-[pose=carrot]/rabbit:hidden group-data-[pose=idle]/rabbit:hidden"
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
                <div
                    data-journey="rabbit-carrot"
                    className={cn(
                        "absolute hidden [image-rendering:pixelated]",
                        "group-data-[pose=carrot]/rabbit:group-data-[carrot=buried]/rabbit:block",
                        "motion-safe:animate-journey-carrot"
                    )}
                    style={CARROT_LOOP_STYLE}
                />
                <div
                    data-journey="rabbit-carrot-pull"
                    className={cn(
                        "absolute hidden [image-rendering:pixelated]",
                        "group-data-[pose=carrot]/rabbit:group-data-[carrot=pulled]/rabbit:block",
                        "motion-safe:animate-journey-carrot-pull motion-reduce:[background-position-x:var(--strip-end)]"
                    )}
                    style={CARROT_PULL_STYLE}
                />
            </div>
            <button
                type="button"
                data-journey="rabbit-pull"
                aria-label={pullLabel}
                onClick={onPull}
                className={cn(
                    "pointer-events-auto absolute bottom-2.5 left-[calc(22%_+_round(var(--journey-lead),2px))] hidden h-20 w-24",
                    "peer-data-[pose=carrot]/rabbit:peer-data-[carrot=buried]/rabbit:block"
                )}
            />
        </div>
    );
};

JourneySceneRabbit.displayName = "JourneySceneRabbit";

export { JourneySceneRabbit };
export type { JourneySceneRabbitProps };
