import { useCallback, useRef } from "react";

import { useEventListener } from "@shared/lib/hooks";

import { ENERGY_DECAY, ENERGY_PER_PIXEL } from "../constants.ts";


type UsePointerEnergyReturn = (delta: number) => number;

const usePointerEnergy = (isEnabled: boolean): UsePointerEnergyReturn => {
    const energy = useRef(0);

    const handlePointerMove = useCallback((event: PointerEvent) => {
        const travelled = Math.hypot(event.movementX || 0, event.movementY || 0);
        energy.current = Math.min(1, energy.current + travelled * ENERGY_PER_PIXEL);
    }, []);

    useEventListener("pointermove", handlePointerMove, { isEnabled, isPassive: true });

    return useCallback((delta: number): number => {
        energy.current *= Math.exp(-ENERGY_DECAY * delta);
        return energy.current;
    }, []);
};

export { usePointerEnergy };
export type { UsePointerEnergyReturn };
