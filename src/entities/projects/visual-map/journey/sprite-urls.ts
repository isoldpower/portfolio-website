import type { JourneyTheme } from "../../model";


interface LandmarkSprite {
    src: string;
    width: number;
    height: number;
}

interface ThemeSprites {
    far: string;
    nearA: string;
    nearB: string;
    mid: string;
    height: number;
    blinkSeconds: number;
    entry: LandmarkSprite;
    exit: LandmarkSprite;
}

interface BackdropSprites {
    far: string;
    mid: string;
    height: number;
}

interface SpriteSize {
    width: number;
    height: number;
}

interface ThemeSpriteSource {
    location: string;
    height: number;
    blinkSeconds: number;
    entry: SpriteSize;
    exit: SpriteSize;
}

const SPRITE_ROOT = "/images/journey";
const SPRITE_EXTENSION = ".png";
const PATH_SEPARATOR = "/";

const spriteUrl = (...segments: readonly string[]): string => {
    return [SPRITE_ROOT, ...segments].join(PATH_SEPARATOR) + SPRITE_EXTENSION;
};

const toThemeSprites = ({ location, height, blinkSeconds, entry, exit }: ThemeSpriteSource): ThemeSprites => {
    return {
        far: spriteUrl(location, "far"),
        nearA: spriteUrl(location, "near-a"),
        nearB: spriteUrl(location, "near-b"),
        mid: spriteUrl(location, "mid"),
        height,
        blinkSeconds,
        entry: { src: spriteUrl(location, "entry"), ...entry },
        exit: { src: spriteUrl(location, "exit"), ...exit },
    };
};

const FINANCE_SOURCE: ThemeSpriteSource = {
    location: "finance",
    height: 133,
    blinkSeconds: 1.4,
    entry: { width: 64, height: 70 },
    exit: { width: 92, height: 96 },
};
const WARSHIPS_SOURCE: ThemeSpriteSource = {
    location: "naval",
    height: 133,
    blinkSeconds: 2.2,
    entry: { width: 56, height: 58 },
    exit: { width: 168, height: 124 },
};
const NETWORK_SOURCE: ThemeSpriteSource = {
    location: "dns",
    height: 150,
    blinkSeconds: 1.2,
    entry: { width: 46, height: 80 },
    exit: { width: 84, height: 96 },
};

const JOURNEY_SPRITES = {
    clouds: spriteUrl("clouds"),
    ground: spriteUrl("ground"),
    holeBack: spriteUrl("hole_back"),
    holeFront: spriteUrl("hole_front"),
    oldTree: spriteUrl("meadow", "old-tree"),
    rabbitIdle: spriteUrl("rabbit-idle"),
    rabbitRun: spriteUrl("rabbit-run"),
    rabbitCarrot: spriteUrl("rabbit-carrot"),
    rabbitCarrotSuccess: spriteUrl("rabbit-carrot-success"),
} as const;

const FOREST_SPRITES: BackdropSprites = {
    far: spriteUrl("forest", "far"),
    mid: spriteUrl("forest", "mid"),
    height: 133,
};

const THEME_SPRITES: Record<JourneyTheme, ThemeSprites> = {
    finance: toThemeSprites(FINANCE_SOURCE),
    warships: toThemeSprites(WARSHIPS_SOURCE),
    network: toThemeSprites(NETWORK_SOURCE),
};

export { FOREST_SPRITES, JOURNEY_SPRITES, THEME_SPRITES };
export type { BackdropSprites, LandmarkSprite, ThemeSprites };
