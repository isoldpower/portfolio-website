import { useCallback, useState } from "react";

import type { CarrotState } from "@entities/site-artwork/carrot-island";
import type { RefCallback } from "react";


interface UseCarrotIslandReturn {
    ref: RefCallback<HTMLElement>;
    carrot: CarrotState;
    pull: () => void;
}

const useCarrotIsland = (): UseCarrotIslandReturn => {
    const [carrot, setCarrot] = useState<CarrotState>("buried");

    const ref = useCallback<RefCallback<HTMLElement>>((element) => {
        if (element === null) {
            return undefined;
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry?.isIntersecting) {
                setCarrot("buried");
            }
        });

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, []);

    const pull = useCallback(() => {
        setCarrot("pulled");
    }, []);

    return { ref, carrot, pull };
};

export { useCarrotIsland };
export type { UseCarrotIslandReturn };
