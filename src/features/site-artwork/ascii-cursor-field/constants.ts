import type { CursorFieldState } from "./types.ts";


const FIELD_RADIUS = 84;
const FIELD_PUSH = 3;

const HOVER_INTENSITY = 0.55;
const ATTACK_RATE = 22;
const RELEASE_RATE = 5;
const SETTLE_EPSILON = 0.005;

const MOTION_GAIN = 0.35;
const MAX_MOTION = 8;
const MOTION_DECAY = 7;
const MAX_FRAME_DELTA = 0.05;

const RESTING_FIELD: CursorFieldState = {
    clientX: 0,
    clientY: 0,
    localX: 0,
    localY: 0,
    motionX: 0,
    motionY: 0,
    intensity: 0,
};

export {
    ATTACK_RATE,
    FIELD_PUSH,
    FIELD_RADIUS,
    HOVER_INTENSITY,
    MAX_FRAME_DELTA,
    MAX_MOTION,
    MOTION_DECAY,
    MOTION_GAIN,
    RELEASE_RATE,
    RESTING_FIELD,
    SETTLE_EPSILON,
};
