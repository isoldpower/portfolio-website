import { useMemo } from "react";

import { MEADOW_FINISH_LANDMARKS, MEADOW_START_ITEMS } from "../constants.ts";
import { useJourney } from "../context/use-journey.ts";
import { finishRunDistance } from "../geometry/journey-geometry.ts";

import type { MeadowItem } from "../types.ts";


interface UseJourneyMeadowReturn {
    startItems: readonly MeadowItem[];
    finishItems: readonly MeadowItem[];
    finishX: number;
}

const useJourneyMeadow = (): UseJourneyMeadowReturn => {
    const { journeyStops } = useJourney();
    const finishX = finishRunDistance(journeyStops.length);

    const finishItems = useMemo(() => {
        return MEADOW_FINISH_LANDMARKS.map((finishItem) => {
            return { ...finishItem, worldX: finishX + finishItem.worldX };
        });
    }, [finishX]);

    return useMemo(() => ({
        startItems: MEADOW_START_ITEMS,
        finishItems,
        finishX
    }), [finishItems, finishX]);
};

export { useJourneyMeadow };
export type { UseJourneyMeadowReturn };
