const SPRITE_ROOT = "/images/journey";

const CARROT_ISLAND_SPRITES = {
    struggle: `${SPRITE_ROOT}/rabbit-carrot.png`,
    pull: `${SPRITE_ROOT}/rabbit-carrot-success.png`,
} as const;

const PIXEL_SCALE = 2;
const GROUND_ROW = 3;
const RABBIT_LEFT = 6;

const RABBIT_FRAME = {
    width: 72,
    height: 48,
    struggleFrames: 20,
    pullFrames: 11,
    sink: 4,
} as const;

export { CARROT_ISLAND_SPRITES, GROUND_ROW, PIXEL_SCALE, RABBIT_FRAME, RABBIT_LEFT };
