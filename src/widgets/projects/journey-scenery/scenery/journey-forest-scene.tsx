import { JourneyScene } from "@entities/projects/journey-scene";
import { FOREST_SPRITES, JOURNEY_LAYERS, MEADOW_SPRITES } from "@entities/projects/visual-map";
import { PixelSprite } from "@shared/ui-toolkit/pixel-sprite";

import type { MeadowItem } from "@features/projects/journey-scroll";
import type { ReactNode } from "react";


interface JourneyForestSceneProps {
    scene: string;
    meadowItems: readonly MeadowItem[];
    children?: ReactNode;
}

function JourneyForestScene({ scene, meadowItems, children }: JourneyForestSceneProps) {
    return (
        <JourneyScene scene={scene}>
            {children}
            <JourneyScene.Layer
                src={FOREST_SPRITES.far}
                height={FOREST_SPRITES.height}
                parallax={JOURNEY_LAYERS.far.parallax}
            />
            <JourneyScene.Layer
                src={FOREST_SPRITES.mid}
                height={JOURNEY_LAYERS.mid.height}
                parallax={JOURNEY_LAYERS.mid.parallax}
            />
            <JourneyScene.World className="bottom-0">
                {meadowItems.map((meadowItem) => (
                    <JourneyScene.WorldItem key={meadowItem.key} x={meadowItem.worldX}>
                        <PixelSprite art={MEADOW_SPRITES[meadowItem.spriteName]} className="block" />
                    </JourneyScene.WorldItem>
                ))}
            </JourneyScene.World>
        </JourneyScene>
    );
}

export { JourneyForestScene };
export type { JourneyForestSceneProps };
