import { useCallback } from "react";

import { gsap, ScrollTrigger } from "@shared/lib/gsap";

import { ENTER_END, ENTER_START, OFFSCREEN_END, OFFSCREEN_START } from "../constants.ts";


type RevealPlayer = (batch: Element[]) => void;

type UseReplayBatchReturn = (
    targets: HTMLElement[],
    hiddenState: gsap.TweenVars,
    play: RevealPlayer
) => void;

const useReplayBatch = (): UseReplayBatchReturn => {
    const showHidden = useCallback((
        hiddenElements: Set<Element>,
        batch: Element[],
        play: RevealPlayer
    ) => {
        const pendingElements = batch.filter((element) => {
            return hiddenElements.delete(element);
        });

        if (pendingElements.length > 0) {
            play(pendingElements);
        }
    }, []);

    const hideShown = useCallback((
        hiddenElements: Set<Element>,
        batch: Element[],
        hiddenState: gsap.TweenVars
    ) => {
        const shownElements = batch.filter((element) => !hiddenElements.has(element));

        if (shownElements.length !== 0) {
            gsap.killTweensOf(shownElements);
            gsap.set(shownElements, {...hiddenState});
            shownElements.forEach((element) => {
                hiddenElements.add(element);
            });
        }
    }, []);

    return useCallback((targets, hiddenState, play) => {
        const hiddenElements = new Set<Element>(targets);

        function show(batch: Element[]) {
            showHidden(hiddenElements, batch, play);
        }
        function hide(batch: Element[]) {
            hideShown(hiddenElements, batch, hiddenState);
        }

        gsap.set(targets, { ...hiddenState });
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
    }, [showHidden, hideShown]);
};

export { useReplayBatch };
export type { RevealPlayer, UseReplayBatchReturn };
