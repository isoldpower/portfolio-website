import { LEDGE_HEIGHT } from "./constants.ts";
import { JourneySceneCarrot } from "./scene/journey-scene-carrot.tsx";
import { JourneySceneFloor } from "./scene/journey-scene-floor.tsx";
import { JourneySceneGround } from "./scene/journey-scene-ground.tsx";
import { JourneySceneHills } from "./scene/journey-scene-hills.tsx";
import { JourneySceneHole } from "./scene/journey-scene-hole.tsx";
import { JourneySceneLandmark } from "./scene/journey-scene-landmark.tsx";
import { JourneySceneLayer } from "./scene/journey-scene-layer.tsx";
import { JourneySceneOldTree } from "./scene/journey-scene-old-tree.tsx";
import { JourneySceneRabbit } from "./scene/journey-scene-rabbit.tsx";
import { JourneySceneTower } from "./scene/journey-scene-tower.tsx";
import { JourneySceneWorldItem } from "./scene/journey-scene-world-item.tsx";
import { JourneySceneWorld } from "./scene/journey-scene-world.tsx";

import type { JourneySceneCarrotProps } from "./scene/journey-scene-carrot.tsx";
import type { JourneySceneFloorProps } from "./scene/journey-scene-floor.tsx";
import type { JourneySceneGroundProps } from "./scene/journey-scene-ground.tsx";
import type { JourneySceneHillsProps } from "./scene/journey-scene-hills.tsx";
import type { JourneySceneHoleProps } from "./scene/journey-scene-hole.tsx";
import type { JourneySceneLandmarkProps } from "./scene/journey-scene-landmark.tsx";
import type { JourneySceneLayerProps } from "./scene/journey-scene-layer.tsx";
import type { JourneySceneOldTreeProps } from "./scene/journey-scene-old-tree.tsx";
import type { JourneySceneRabbitProps } from "./scene/journey-scene-rabbit.tsx";
import type { JourneySceneTowerProps } from "./scene/journey-scene-tower.tsx";
import type { JourneySceneWorldItemProps } from "./scene/journey-scene-world-item.tsx";
import type { JourneySceneWorldProps } from "./scene/journey-scene-world.tsx";
import type { CSSProperties, FC, ReactNode } from "react";


interface JourneySceneProps {
    scene: string;
    children: ReactNode;
}

type JourneySceneObject = FC<JourneySceneProps> & {
    Tower: FC<JourneySceneTowerProps>;
    Floor: FC<JourneySceneFloorProps>;
    Layer: FC<JourneySceneLayerProps>;
    Hills: FC<JourneySceneHillsProps>;
    World: FC<JourneySceneWorldProps>;
    WorldItem: FC<JourneySceneWorldItemProps>;
    Rabbit: FC<JourneySceneRabbitProps>;
    OldTree: FC<JourneySceneOldTreeProps>;
    Carrot: FC<JourneySceneCarrotProps>;
    Hole: FC<JourneySceneHoleProps>;
    Landmark: FC<JourneySceneLandmarkProps>;
    Ground: FC<JourneySceneGroundProps>;
};

const SCENE_STYLE: CSSProperties = { bottom: LEDGE_HEIGHT };

const JourneyScene: JourneySceneObject = ({ scene, children }) => {
    return (
        <div
            data-journey-scene={scene}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden"
            style={SCENE_STYLE}
        >
            {children}
        </div>
    );
};

JourneyScene.Tower = JourneySceneTower;
JourneyScene.Floor = JourneySceneFloor;
JourneyScene.Layer = JourneySceneLayer;
JourneyScene.Hills = JourneySceneHills;
JourneyScene.World = JourneySceneWorld;
JourneyScene.WorldItem = JourneySceneWorldItem;
JourneyScene.Rabbit = JourneySceneRabbit;
JourneyScene.OldTree = JourneySceneOldTree;
JourneyScene.Carrot = JourneySceneCarrot;
JourneyScene.Hole = JourneySceneHole;
JourneyScene.Landmark = JourneySceneLandmark;
JourneyScene.Ground = JourneySceneGround;
JourneyScene.displayName = "JourneyScene";

export { JourneyScene };
export type { JourneySceneProps };
