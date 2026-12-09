import { JourneyScene } from "@entities/projects/journey-scene";
import { useJourneyTower } from "@features/projects/journey-scroll";


function JourneyHoleFronts() {
    const { floorHeight, floorLevels, floorLayoutAt } = useJourneyTower();

    return (
        <JourneyScene.Tower floorHeight={floorHeight}>
            {floorLevels.map((floorLevel) => (
                <JourneyScene.Floor key={floorLevel} level={floorLevel}>
                    <JourneyScene.World className="bottom-5.5">
                        {floorLayoutAt(floorLevel).holeCenters.map((holeCenterX) => (
                            <JourneyScene.Hole key={holeCenterX} centerX={holeCenterX} part="front" />
                        ))}
                    </JourneyScene.World>
                </JourneyScene.Floor>
            ))}
        </JourneyScene.Tower>
    );
}

export { JourneyHoleFronts };
