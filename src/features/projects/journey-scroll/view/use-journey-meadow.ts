import { useMemo } from "react";

import {
    MEADOW_DECORATIONS,
    MEADOW_FINISH_LANDMARKS,
    MEADOW_REPEAT,
    MEADOW_REPEATS,
    MEADOW_START_LANDMARKS,
} from "../constants.ts";
import { useJourney } from "../context/use-journey.ts";
import { finishRunDistance } from "../geometry/journey-geometry.ts";

import type { MeadowItem } from "../types.ts";


interface UseJourneyMeadowReturn {
    startItems: readonly MeadowItem[];
    finishItems: readonly MeadowItem[];
    finishX: number;
}

const MEADOW_ITEMS: readonly MeadowItem[] = MEADOW_REPEATS.flatMap((repeatIndex) => {
    return MEADOW_DECORATIONS.map(([spriteName, offsetX], decorationOrder) => {
        return {
            key: `${spriteName}-${String(repeatIndex)}-${String(decorationOrder)}`,
            spriteName,
            worldX: repeatIndex * MEADOW_REPEAT + offsetX
        };
    });
});

const START_ITEMS: readonly MeadowItem[] = [...MEADOW_ITEMS, ...MEADOW_START_LANDMARKS];

const FINISH_ITEMS: readonly MeadowItem[] = MEADOW_FINISH_LANDMARKS;

const useJourneyMeadow = (): UseJourneyMeadowReturn => {
    const { journeyStops } = useJourney();
    const finishX = finishRunDistance(journeyStops.length);

    const finishItems = useMemo(() => {
        return FINISH_ITEMS.map((finishItem) => {
            return { ...finishItem, worldX: finishX + finishItem.worldX };
        });
    }, [finishX]);

    return useMemo(() => ({
        startItems: START_ITEMS,
        finishItems,
        finishX
    }), [finishItems, finishX]);
};

export { useJourneyMeadow };
export type { UseJourneyMeadowReturn };
