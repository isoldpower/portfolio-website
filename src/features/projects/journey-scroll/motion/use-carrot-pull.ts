import { useCallback } from "react";

import { useJourney } from "../context/use-journey.ts";


type UseCarrotPullReturn = () => void;

const useCarrotPull = (): UseCarrotPullReturn => {
    const { stageRef } = useJourney();

    return useCallback(() => {
        stageRef.current?.querySelector('[data-journey="rabbit"]')?.setAttribute("data-carrot", "pulled");
    }, [stageRef]);
};

export { useCarrotPull };
export type { UseCarrotPullReturn };
