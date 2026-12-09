import { gsap, useGSAP } from "@shared/lib/gsap";

import { MOTION_QUERY } from "./constants.ts";
import { useEnterReveals } from "./engine/use-enter-reveals.ts";
import { useParallaxDrift } from "./engine/use-parallax-drift.ts";


const useScrollReveal = (): void => {
    const addEnterReveals = useEnterReveals();
    const addParallaxDrift = useParallaxDrift();

    useGSAP(() => {
        gsap.matchMedia().add(MOTION_QUERY, () => {
            addEnterReveals();
            addParallaxDrift();
        });
    }, { dependencies: [addEnterReveals, addParallaxDrift] });
};

export { useScrollReveal };
