import { useCallback } from "react";

import type { CellArranger } from "@shared/lib/types";


const useChainedArranger = (first: CellArranger, second: CellArranger): CellArranger => {
    return useCallback((restingX, restingY, canvasWidth, canvasHeight, placement) => {
        first(restingX, restingY, canvasWidth, canvasHeight, placement);
        second(restingX, restingY, canvasWidth, canvasHeight, placement);
    }, [first, second]);
};

export { useChainedArranger };
