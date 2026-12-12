const LAYER_TILE_WIDTH = 1792;
const LAYER_PIXEL_SCALE = 2;
const LEDGE_HEIGHT = 22;
const TOWER_TOP = 370;
const HEADROOM_FADE = 4;

const OLD_TREE_SPRITE = { width: 186, height: 180, groundRow: 172, holeColumn: 34 } as const;
const HOLE_SPRITE = { width: 50, height: 16, groundRow: 5 } as const;

export {
    HEADROOM_FADE,
    HOLE_SPRITE,
    LAYER_PIXEL_SCALE,
    LAYER_TILE_WIDTH,
    LEDGE_HEIGHT,
    OLD_TREE_SPRITE,
    TOWER_TOP,
};
