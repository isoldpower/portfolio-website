import { range } from "@shared/lib/utilities";

import { RUNNER_CYCLE_SECONDS, RUNNER_PIXEL_COUNT } from "./constants.ts";

import type { FC } from "react";


const PIXEL_STEP_SECONDS = RUNNER_CYCLE_SECONDS / RUNNER_PIXEL_COUNT;

type FinanceInfraNoticeRunnerProps = Record<never, never>;

const FinanceInfraNoticeRunner: FC<FinanceInfraNoticeRunnerProps> = () => (
    <span aria-hidden="true" className="flex h-lh items-center gap-1 pt-2">
        {range(RUNNER_PIXEL_COUNT).map((pixelIndex) => (
            <span
                key={pixelIndex}
                className="size-1.5 bg-accent opacity-15 motion-safe:animate-pixel-run motion-reduce:opacity-40"
                style={{ animationDelay: `${String(pixelIndex * PIXEL_STEP_SECONDS - RUNNER_CYCLE_SECONDS)}s` }}
            />
        ))}
    </span>
);

FinanceInfraNoticeRunner.displayName = "FinanceInfraNoticeRunner";

export { FinanceInfraNoticeRunner };
export type { FinanceInfraNoticeRunnerProps };
