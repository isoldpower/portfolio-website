import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback } from "react";

import {
    ENTER_END,
    ENTER_START,
    OFFSCREEN_END,
    OFFSCREEN_START,
    REVEAL_MARKERS,
    RISE_DURATION,
    RISE_OFFSET,
    RISE_STAGGER,
    RISE_STEPS,
    SCAN_DURATION,
    SCAN_STEPS,
    STAGGER_DURATION,
    STAGGER_INTERVAL,
    STAGGER_OFFSET,
    STAGGER_STEPS
} from "../constants.ts";


type UseEnterRevealsReturn = () => void;

const useEnterReveals = (): UseEnterRevealsReturn => {
    const riseEffectCallback = useCallback((batch: Element[]) => {
        gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: RISE_DURATION,
            ease: `steps(${String(RISE_STEPS)})`,
            stagger: RISE_STAGGER,
            clearProps: "transform,opacity,visibility",
        });
    }, []);

    const scanEffectCallback = useCallback((batch: Element[]) => {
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

    const stagerEffectCallback = useCallback((batch: Element[]) => {
        gsap.to(batch, {
            autoAlpha: 1,
            x: 0,
            duration: STAGGER_DURATION,
            ease: `steps(${String(STAGGER_STEPS)})`,
            stagger: STAGGER_INTERVAL,
            clearProps: "transform,opacity,visibility",
        });
    }, []);

    const bindReplay = useCallback((
        targets: HTMLElement[],
        hiddenState: () => gsap.TweenVars,
        play: (batch: Element[]) => void
    ) => {
        const hidden = new Set<Element>(targets);

        const show = (batch: Element[]) => {
            const pending = batch.filter((element) => {
                return hidden.delete(element);
            });

            if (pending.length > 0) {
                play(pending);
            }
        };

        const hide = (batch: Element[]) => {
            const shown = batch.filter((element) => {
                return !hidden.has(element);
            });

            if (shown.length === 0) {
                return;
            }

            gsap.killTweensOf(shown);
            gsap.set(shown, hiddenState());
            shown.forEach((element) => {
                hidden.add(element);
            });
        };

        gsap.set(targets, hiddenState());
        ScrollTrigger.batch(targets, {
            start: ENTER_START,
            end: ENTER_END,
            onEnter: show,
            onEnterBack: show,
        });
        ScrollTrigger.batch(targets, {
            start: OFFSCREEN_START,
            end: OFFSCREEN_END,
            onLeave: hide,
            onLeaveBack: hide,
        });
    }, []);

    const addRise = useCallback(() => {
        bindReplay(
            gsap.utils.toArray<HTMLElement>(`.${REVEAL_MARKERS.rise}`),
            () => {
                return { autoAlpha: 0, y: RISE_OFFSET };
            },
            riseEffectCallback
        );
    }, [bindReplay, riseEffectCallback]);

    const addScan = useCallback(() => {
        bindReplay(
            gsap.utils.toArray<HTMLElement>(`.${REVEAL_MARKERS.scan}`),
            () => {
                return { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.4 };
            },
            scanEffectCallback
        );
    }, [bindReplay, scanEffectCallback]);

    const addStagger = useCallback(() => {
        bindReplay(
            gsap.utils.toArray<HTMLElement>(`.${REVEAL_MARKERS.stagger} > *`),
            () => {
                return { autoAlpha: 0, x: STAGGER_OFFSET };
            },
            stagerEffectCallback
        );
    }, [bindReplay, stagerEffectCallback]);

    return useCallback(() => {
        addRise();
        addScan();
        addStagger();
    }, [addRise, addScan, addStagger]);
};

export { useEnterReveals };
export type { UseEnterRevealsReturn };
