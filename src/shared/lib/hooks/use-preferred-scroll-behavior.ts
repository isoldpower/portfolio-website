import { usePrefersReducedMotion } from "./use-prefers-reduced-motion.ts";


const usePreferredScrollBehavior = (): ScrollBehavior => {
    const isReducedMotion = usePrefersReducedMotion();

    return isReducedMotion ? "instant" : "smooth";
};

export { usePreferredScrollBehavior };
