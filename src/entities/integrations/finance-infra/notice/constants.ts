import type { FinanceInfraNoticeTone } from "./types.ts";


const NOTICE_DOT_CLASSES: Record<FinanceInfraNoticeTone, string> = {
    idle: "bg-subtle",
    pending: "bg-accent",
    error: "bg-negative",
};

const RUNNER_PIXEL_COUNT = 16;
const RUNNER_CYCLE_SECONDS = 1.6;

export { NOTICE_DOT_CLASSES, RUNNER_CYCLE_SECONDS, RUNNER_PIXEL_COUNT };
