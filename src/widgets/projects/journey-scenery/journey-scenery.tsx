import { useTranslation } from "react-i18next";

import { JourneyScene } from "@entities/projects/journey-scene";
import { THEME_SPRITES } from "@entities/projects/visual-map";
import { RabbitPullHover } from "@features/projects/journey-animations";
import { useCarrotPull, useJourney, useJourneyMeadow, useJourneyTower } from "@features/projects/journey-scroll";
import { AnimationComposer } from "@shared/lib/components";

import { JourneyClouds } from "./scenery/journey-clouds.tsx";
import { JourneyForestScene } from "./scenery/journey-forest-scene.tsx";
import { JourneyFloorFixtures } from "./scenery/journey-floor-fixtures.tsx";
import { JourneyHoleFronts } from "./scenery/journey-hole-fronts.tsx";
import { JourneyMeadowScene } from "./scenery/journey-meadow-scene.tsx";
import { JourneyThemeScene } from "./scenery/journey-theme-scene.tsx";


function JourneyScenery() {
    const { t } = useTranslation();
    const { journeyStops } = useJourney();
    const { startItems, finishItems, finishX } = useJourneyMeadow();
    const { floorHeight, headroom, hopHeight, digDepth, finishLevel, treeHoleX, floorLayoutAt } = useJourneyTower();
    const pullCarrot = useCarrotPull();

    return (
        <>
            <JourneyScene.Tower floorHeight={floorHeight} headroom={headroom}>
                <JourneyScene.Floor level={0}>
                    <JourneyMeadowScene scene="meadow" meadowItems={startItems}>
                        <JourneyClouds />
                    </JourneyMeadowScene>
                    <JourneyScene.Ground />
                    <JourneyScene.World className="bottom-5.5">
                        <JourneyScene.OldTree holeCenterX={treeHoleX} />
                    </JourneyScene.World>
                </JourneyScene.Floor>
                {journeyStops.map((journeyStop, stopIndex) => (
                    <JourneyScene.Floor key={journeyStop.key} level={stopIndex + 1}>
                        <JourneyThemeScene scene={String(stopIndex)} theme={journeyStop.theme}>
                            <JourneyClouds />
                        </JourneyThemeScene>
                        <JourneyScene.Ground />
                        <JourneyFloorFixtures
                            layout={floorLayoutAt(stopIndex + 1)}
                            landmarks={THEME_SPRITES[journeyStop.theme]}
                        />
                    </JourneyScene.Floor>
                ))}
                <JourneyScene.Floor level={finishLevel}>
                    <JourneyForestScene scene="finish" meadowItems={finishItems}>
                        <JourneyClouds />
                    </JourneyForestScene>
                    <JourneyScene.World className="bottom-5.5">
                        <JourneyScene.Carrot rabbitX={finishX} />
                    </JourneyScene.World>
                    <JourneyScene.Ground />
                    <JourneyFloorFixtures layout={floorLayoutAt(finishLevel)} />
                </JourneyScene.Floor>
            </JourneyScene.Tower>
            <AnimationComposer>
                <RabbitPullHover />
                <JourneyScene.Rabbit
                    label={t("journey.rabbit")}
                    pullLabel={t("journey.rabbit_pull")}
                    hopHeight={hopHeight}
                    digDepth={digDepth}
                    onPull={pullCarrot}
                />
            </AnimationComposer>
            <JourneyHoleFronts />
        </>
    );
}

export { JourneyScenery };
