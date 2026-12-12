import type { JourneyState, JumpVariableTween, MeadowDecoration, MeadowItem, MeadowLandmark } from "./types.ts";


const TRAVEL_LENGTH = 1200;
const HOLD_LENGTH = 1320;
const PANEL_APPROACH = 560;
const PANEL_DEPART = 420;
const PANEL_SHIFT = 24;
const APPROACH_EASE = "power2.out";
const DEPART_EASE = "power1.in";
const SCROLL_PER_CAMERA = 0.36;
const STAGE_HEIGHT = 760;
const HEADER_OFFSET = 50;
const MIN_STAGE_FIT = 0.5;

const FLOOR_HEIGHT = 322;
const TOWER_HEADROOM = 48;
const ENTRY_LANDMARK_GAP = 60;
const EXIT_LANDMARK_GAP = 60;
const RUN_SPEED = 0.9;
const TAKEOFF_POINT = 0.45;
const APEX_POINT = 0.52;
const BURROW_POINT = 0.6;
const EMERGE_POINT = 0.86;
const LEAP_APEX_POINT = 0.93;
const LEAP_DISTANCE = 96;
const HOP_HEIGHT = 40;
const DIG_DEPTH = 96;
const RABBIT_CENTER = 48;
const HOP_RISE_EASE = "power2.out";
const DIVE_EASE = "power2.in";
const TUNNEL_EASE = "power2.inOut";
const EMERGE_EASE = "power2.out";
const FORWARD_LANDING_SPLIT = 0.3;
const BACKWARD_LANDING_SPLIT = 0.7;
const FINISH_RUN = 360;
const FINISH_TOLERANCE = 4;
const RUN_LEG = BURROW_POINT * TRAVEL_LENGTH;
const LEAP_START = EMERGE_POINT * TRAVEL_LENGTH;

const FLOOR_TWEEN: JumpVariableTween = {
    variable: "--journey-floor",
    from: 0,
    to: 1,
    span: [BURROW_POINT, EMERGE_POINT],
    ease: TUNNEL_EASE,
    isFirst: true,
};

const DIG_TWEENS: readonly JumpVariableTween[] = [
    { variable: "--journey-dig", from: 0, to: 1, span: [APEX_POINT, BURROW_POINT], ease: DIVE_EASE, isFirst: true },
    { variable: "--journey-dig", from: 1, to: 0, span: [EMERGE_POINT, LEAP_APEX_POINT], ease: EMERGE_EASE, isFirst: false },
];

const HOP_TWEENS: readonly JumpVariableTween[] = [
    { variable: "--journey-hop", from: 0, to: 1, span: [TAKEOFF_POINT, APEX_POINT], ease: HOP_RISE_EASE, isFirst: true },
    { variable: "--journey-hop", from: 1, to: 0, span: [APEX_POINT, BURROW_POINT], ease: DIVE_EASE, isFirst: false },
    { variable: "--journey-hop", from: 0, to: 1, span: [EMERGE_POINT, LEAP_APEX_POINT], ease: HOP_RISE_EASE, isFirst: false },
    { variable: "--journey-hop", from: 1, to: 0, span: [LEAP_APEX_POINT, 1], ease: DIVE_EASE, isFirst: false },
];

const RUN_FRAME_LENGTH = 43;
const RUN_FRAME_COUNT = 6;
const RUN_FRAME_WIDTH = 96;
const RUN_IDLE_MS = 280;
const RISE_FRAME = 1;
const FALL_FRAME = 3;
const HOP_FRAME = 1;
const HOP_CYCLE = 3;
const TIMELINE_DEFAULTS = { ease: "none" } as const;
const PIN_SETTINGS = {
    pin: true,
    scrub: true,
    invalidateOnRefresh: true,
} as const;
const SNAP_SETTINGS = {
    delay: 0.3,
    duration: { min: 0.3, max: 0.7 },
    ease: "power1.inOut",
    inertia: false,
} as const;
const LANDING_OVERSHOOT = 8;
const KEY_ACTIVE_VIEWPORT_SHARE = 0.5;
const KEY_SCROLL_SPEED = 520;
const KEY_SCROLL_RAMP_MS = 160;
const KEY_TAP_DISTANCE = 60;
const JOURNEY_KEY_STEPS: Readonly<Partial<Record<string, number>>> = {
    ArrowLeft: -1,
    ArrowRight: 1,
    KeyA: -1,
    KeyD: 1,
};
const TYPING_TARGETS = "input, textarea, select, [contenteditable]:not([contenteditable='false'])";

const START_FADE = [0.003, 0.02] as const;
const FINISH_FADE = [0.975, 0.995] as const;
const SHOT_MIX = [0.25, 0.6] as const;
const FADE_EASE = "power1.inOut";
const SHOT_SHIFT = 12;
const VIEW_DIM = 0.35;
const SHOT_MARKERS = [0, 1] as const;

const INITIAL_JOURNEY_STATE: JourneyState = {
    phase: "start",
    activeStopIndex: null,
    reachedStopCount: 0,
    livePanelIndex: null,
};
const START_MIDPOINT = (START_FADE[0] + START_FADE[1]) / 2;
const STOP_RANGE = TRAVEL_LENGTH / 2;

const MEADOW_REPEAT = 1560;
const MEADOW_REPEATS = [-1, 0, 1] as const;

const MEADOW_DECORATIONS: readonly MeadowDecoration[] = [
    ["tuftA", 40], ["rock", 150], ["flowers", 260], ["tuftB", 380], ["bush", 520], ["tuftA", 640],
    ["flowers", 770], ["rock", 900], ["tuftB", 1010], ["bush", 1150], ["tuftA", 1290], ["flowers", 1420],
];

const MEADOW_START_LANDMARKS: readonly MeadowLandmark[] = [
    { key: "burrow", spriteName: "burrow", worldX: -110 },
    { key: "sign-start", spriteName: "signStart", worldX: 200 },
];

const MEADOW_FINISH_LANDMARKS: readonly MeadowLandmark[] = [
    { key: "sprout-a", spriteName: "sprout", worldX: 216 },
    { key: "sprout-b", spriteName: "sprout", worldX: 232 },
    { key: "finish", spriteName: "finish", worldX: 252 },
];

const MEADOW_START_ITEMS: readonly MeadowItem[] = [
    ...MEADOW_REPEATS.flatMap((repeatIndex) => {
        return MEADOW_DECORATIONS.map(([spriteName, offsetX], decorationOrder) => {
            return {
                key: `${spriteName}-${String(repeatIndex)}-${String(decorationOrder)}`,
                spriteName,
                worldX: repeatIndex * MEADOW_REPEAT + offsetX,
            };
        });
    }),
    ...MEADOW_START_LANDMARKS,
];

const SCORE_DIGITS = 5;
const ORDER_DIGITS = 2;
const PERCENT = 100;
const EMPTY_LOCATION = "--";

export {
    APEX_POINT,
    APPROACH_EASE,
    BACKWARD_LANDING_SPLIT,
    BURROW_POINT,
    DEPART_EASE,
    DIG_DEPTH,
    DIG_TWEENS,
    DIVE_EASE,
    EMERGE_EASE,
    EMERGE_POINT,
    EMPTY_LOCATION,
    ENTRY_LANDMARK_GAP,
    EXIT_LANDMARK_GAP,
    FADE_EASE,
    FALL_FRAME,
    FINISH_FADE,
    FINISH_RUN,
    FINISH_TOLERANCE,
    FLOOR_HEIGHT,
    FLOOR_TWEEN,
    FORWARD_LANDING_SPLIT,
    HEADER_OFFSET,
    HOLD_LENGTH,
    HOP_CYCLE,
    HOP_FRAME,
    HOP_HEIGHT,
    HOP_RISE_EASE,
    HOP_TWEENS,
    INITIAL_JOURNEY_STATE,
    JOURNEY_KEY_STEPS,
    KEY_ACTIVE_VIEWPORT_SHARE,
    KEY_SCROLL_RAMP_MS,
    KEY_SCROLL_SPEED,
    KEY_TAP_DISTANCE,
    LANDING_OVERSHOOT,
    LEAP_APEX_POINT,
    LEAP_DISTANCE,
    LEAP_START,
    MEADOW_DECORATIONS,
    MEADOW_FINISH_LANDMARKS,
    MEADOW_REPEAT,
    MEADOW_REPEATS,
    MEADOW_START_LANDMARKS,
    MEADOW_START_ITEMS,
    MIN_STAGE_FIT,
    ORDER_DIGITS,
    PANEL_APPROACH,
    PANEL_DEPART,
    PANEL_SHIFT,
    PERCENT,
    PIN_SETTINGS,
    RABBIT_CENTER,
    RISE_FRAME,
    RUN_FRAME_COUNT,
    RUN_FRAME_LENGTH,
    RUN_FRAME_WIDTH,
    RUN_IDLE_MS,
    RUN_LEG,
    RUN_SPEED,
    SCORE_DIGITS,
    SCROLL_PER_CAMERA,
    SHOT_MARKERS,
    SHOT_MIX,
    SHOT_SHIFT,
    SNAP_SETTINGS,
    STAGE_HEIGHT,
    START_FADE,
    START_MIDPOINT,
    STOP_RANGE,
    TAKEOFF_POINT,
    TIMELINE_DEFAULTS,
    TOWER_HEADROOM,
    TRAVEL_LENGTH,
    TUNNEL_EASE,
    TYPING_TARGETS,
    VIEW_DIM,
};
