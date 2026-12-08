import { JourneyScene } from "@entities/projects/journey-scene";

import type { ThemeSprites } from "@entities/projects/visual-map";
import type { FloorLayout } from "@features/projects/journey-scroll";


interface JourneyFloorFixturesProps {
    layout: FloorLayout;
    landmarks?: Pick<ThemeSprites, "entry" | "exit">;
}

function JourneyFloorFixtures({ layout, landmarks }: JourneyFloorFixturesProps) {
    const { holeCenters, entryLandmarkX, exitLandmarkX } = layout;

    return (
        <JourneyScene.World className="bottom-5.5">
            {landmarks && entryLandmarkX !== null && (
                <JourneyScene.Landmark sprite={landmarks.entry} x={entryLandmarkX} anchor="end" />
            )}
            {landmarks && exitLandmarkX !== null && (
                <JourneyScene.Landmark sprite={landmarks.exit} x={exitLandmarkX} />
            )}
            {holeCenters.map((holeCenterX) => (
                <JourneyScene.Hole key={holeCenterX} centerX={holeCenterX} part="back" />
            ))}
        </JourneyScene.World>
    );
}

export { JourneyFloorFixtures };
export type { JourneyFloorFixturesProps };
