import { useCallback } from "react";

import { gsap } from "@shared/lib/gsap";

import {
    REVEAL_MARKERS,
    RISE_DURATION,
    RISE_HIDDEN_STATE,
    RISE_STAGGER,
    RISE_STEPS,
    SCAN_DURATION,
    SCAN_HIDDEN_STATE,
    SCAN_STEPS,
    STAGGER_DURATION,
    STAGGER_HIDDEN_STATE,
    STAGGER_INTERVAL,
    STAGGER_STEPS
} from "../constants.ts";
import { useReplayBatch } from "./use-replay-batch.ts";


type UseEnterRevealsReturn = () => void;

const useEnterReveals = (): UseEnterRevealsReturn => {
    const bindReplay = useReplayBatch();

    const playRise = useCallback((batch: Element[]) => {
        gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: RISE_DURATION,
            ease: `steps(${String(RISE_STEPS)})`,
            stagger: RISE_STAGGER,
            clearProps: "transform,opacity,visibility",
        });
    }, []);

    const playScan = useCallback((batch: Element[]) => {
        gsap.timeline()
            .to(batch, {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: SCAN_DURATION,
                ease: `steps(${String(SCAN_STEPS)})`,
                stagger: RISE_STAGGER,
            }, 0)
            .to(batch, {
                keyframes: { opacity: [0.4, 1, 0.55, 1] },
                duration: SCAN_DURATION,
                ease: "steps(4)",
                clearProps: "clipPath,opacity",
            }, 0);
    }, []);

    const playStagger = useCallback((batch: Element[]) => {
        gsap.to(batch, {
            autoAlpha: 1,
            x: 0,
            duration: STAGGER_DURATION,
            ease: `steps(${String(STAGGER_STEPS)})`,
            stagger: STAGGER_INTERVAL,
            clearProps: "transform,opacity,visibility",
        });
    }, []);

    const addRise = useCallback(() => {
        bindReplay(
            gsap.utils.toArray<HTMLElement>(`.${REVEAL_MARKERS.rise}`),
            RISE_HIDDEN_STATE,
            playRise
        );
    }, [bindReplay, playRise]);

    const addScan = useCallback(() => {
        bindReplay(gsap.utils.toArray<HTMLElement>(
            `.${REVEAL_MARKERS.scan}`),
            SCAN_HIDDEN_STATE,
            playScan
        );
    }, [bindReplay, playScan]);

    const addStagger = useCallback(() => {
        bindReplay(gsap.utils.toArray<HTMLElement>(
            `.${REVEAL_MARKERS.stagger} > *`),
            STAGGER_HIDDEN_STATE,
            playStagger
        );
    }, [bindReplay, playStagger]);

    return useCallback(() => {
        addRise();
        addScan();
        addStagger();
    }, [addRise, addScan, addStagger]);
};

export { useEnterReveals };
export type { UseEnterRevealsReturn };
