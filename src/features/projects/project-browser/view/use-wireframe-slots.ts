import { useCallback, useMemo } from "react";
import { range } from "@shared/lib/utilities";
import { DESKTOP_COLUMNS, PROJECTS_PER_PAGE, TABLET_COLUMNS } from "../constants.ts";


interface BrowserWireframeSlot {
    slotKey: string;
    isOnTablet: boolean;
    isOnDesktop: boolean;
}

const useWireframeSlots = (shownProjectCount: number): readonly BrowserWireframeSlot[] => {
    const fullPageSlotsFor = useCallback((columnCount: number) => {
        return Math.ceil(PROJECTS_PER_PAGE / columnCount) * columnCount;
    }, []);
    const slotCount = useMemo(() => ({
        tablet: fullPageSlotsFor(TABLET_COLUMNS),
        desktop: fullPageSlotsFor(DESKTOP_COLUMNS)
    }), [fullPageSlotsFor]);

    const buildSlotFromIndex = useCallback((index: number): BrowserWireframeSlot => {
        const slotPosition = shownProjectCount + index;

        return {
            slotKey: `wireframe-${String(slotPosition)}`,
            isOnTablet: slotPosition < slotCount.tablet,
            isOnDesktop: slotPosition < slotCount.desktop,
        };
    }, [slotCount, shownProjectCount]);

    return useMemo(() => {
        const desiredSlotCount = Math.max(slotCount.tablet, slotCount.desktop);
        const missingSlotCount = desiredSlotCount - shownProjectCount;

        return range(Math.max(0, missingSlotCount))
            .map(buildSlotFromIndex);
    }, [shownProjectCount, fullPageSlotsFor]);
};

export { useWireframeSlots };
export type { BrowserWireframeSlot };
