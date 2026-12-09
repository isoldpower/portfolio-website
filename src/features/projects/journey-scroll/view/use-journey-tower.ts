import { useCallback, useMemo } from "react";

import { usePrefersReducedMotion } from "@shared/lib/hooks";
import { range } from "@shared/lib/utilities";

import {
    DIG_DEPTH,
    ENTRY_LANDMARK_GAP,
    EXIT_LANDMARK_GAP,
    FLOOR_HEIGHT,
    HOP_HEIGHT,
    TOWER_HEADROOM
} from "../constants.ts";
import { useJourney } from "../context/use-journey.ts";
import { rabbitHoleAt } from "../geometry/journey-geometry.ts";

import type { FloorLayout } from "../types.ts";


interface UseJourneyTowerReturn {
    floorHeight: number;
    headroom: number;
    hopHeight: number;
    digDepth: number;
    finishLevel: number;
    floorLevels: readonly number[];
    treeHoleX: number;
    floorLayoutAt: (floorLevel: number) => FloorLayout;
}

const useJourneyTower = (): UseJourneyTowerReturn => {
    const isReducedMotion = usePrefersReducedMotion();
    const { journeyStops } = useJourney();
    const finishLevel = journeyStops.length + 1;

    const treeHoleX = useMemo(() => {
        return rabbitHoleAt(0);
    }, []);

    const floorLevels = useMemo(() => {
        return range(finishLevel + 1);
    }, [finishLevel]);

    const floorLayoutAt = useCallback((floorLevel: number): FloorLayout => {
        const exitHoleX = floorLevel > 0 ? rabbitHoleAt(floorLevel - 1) : null;
        const entryHoleX = floorLevel > 0 && floorLevel < finishLevel ? rabbitHoleAt(floorLevel) : null;

        return {
            holeCenters: [exitHoleX, entryHoleX].filter((holeX): holeX is number => {
                return holeX !== null;
            }),
            entryLandmarkX: exitHoleX !== null && entryHoleX !== null ? exitHoleX - ENTRY_LANDMARK_GAP : null,
            exitLandmarkX: entryHoleX !== null ? entryHoleX + EXIT_LANDMARK_GAP : null,
        };
    }, [finishLevel]);

    return useMemo(() => ({
        floorHeight: FLOOR_HEIGHT,
        headroom: TOWER_HEADROOM,
        hopHeight: isReducedMotion ? 0 : HOP_HEIGHT,
        digDepth: DIG_DEPTH,
        finishLevel,
        floorLevels,
        treeHoleX,
        floorLayoutAt
    }), [isReducedMotion, finishLevel, floorLevels, treeHoleX, floorLayoutAt]);
};

export { useJourneyTower };
export type { UseJourneyTowerReturn };
