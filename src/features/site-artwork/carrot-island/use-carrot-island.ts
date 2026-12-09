import { useCallback, useState } from "react";

import { useIntersectionRef } from "@shared/lib/hooks";

import type { CarrotState } from "@entities/site-artwork/carrot-island";
import type { RefCallback } from "react";


interface UseCarrotIslandReturn {
    ref: RefCallback<HTMLElement>;
    carrot: CarrotState;
    pull: () => void;
}

const useCarrotIsland = (): UseCarrotIslandReturn => {
    const [carrot, setCarrot] = useState<CarrotState>("buried");

    const buryWhenHidden = useCallback((islandEntry: IntersectionObserverEntry) => {
        if (!islandEntry.isIntersecting) {
            setCarrot("buried");
        }
    }, []);

    const ref = useIntersectionRef<HTMLElement>({ onChange: buryWhenHidden });

    const pull = useCallback(() => {
        setCarrot("pulled");
    }, []);

    return { ref, carrot, pull };
};

export { useCarrotIsland };
export type { UseCarrotIslandReturn };
