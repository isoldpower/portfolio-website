import { useCallback, useEffect, useRef } from "react";

import { useEventListener, usePreferredScrollBehavior } from "@shared/lib/hooks";

import {
    JOURNEY_KEY_STEPS,
    KEY_ACTIVE_VIEWPORT_SHARE,
    KEY_SCROLL_RAMP_MS,
    KEY_SCROLL_SPEED,
    KEY_TAP_DISTANCE,
    TYPING_TARGETS
} from "../constants.ts";

import type { RefObject } from "react";


interface UseJourneyKeysParams {
    scrollTriggerRef: RefObject<ScrollTrigger | null>;
    stopCount: number;
}

interface KeyScroll {
    code: string;
    step: number;
    startedAt: number;
    lastFrameAt: number;
    travelled: number;
    frameId: number;
}

const LOCKED_OVERFLOW = ["hidden", "clip"];
const MILLISECONDS_PER_SECOND = 1000;

const useJourneyKeys = ({ scrollTriggerRef, stopCount }: UseJourneyKeysParams): void => {
    const keyScroll = useRef<KeyScroll | null>(null);
    const scrollBehavior = usePreferredScrollBehavior();

    const isIgnoredKey = useCallback((event: KeyboardEvent): boolean => {
        const isTyping = event.target instanceof Element && event.target.closest(TYPING_TARGETS) !== null;
        const hasModifier = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;

        return event.defaultPrevented || hasModifier || isTyping;
    }, []);

    const isJourneyInReach = useCallback((): boolean => {
        const scrollTrigger = scrollTriggerRef.current;
        const isPageLocked = LOCKED_OVERFLOW.includes(getComputedStyle(document.documentElement).overflowY);
        if (!scrollTrigger || isPageLocked) {
            return false;
        }

        const reach = window.innerHeight * KEY_ACTIVE_VIEWPORT_SHARE;
        return window.scrollY >= scrollTrigger.start - reach && window.scrollY <= scrollTrigger.end + reach;
    }, [scrollTriggerRef]);

    const stopKeyScroll = useCallback(() => {
        if (keyScroll.current) {
            cancelAnimationFrame(keyScroll.current.frameId);
            keyScroll.current = null;
        }
    }, []);

    const advanceKeyScroll = useCallback((frameTime: number) => {
        const activeScroll = keyScroll.current;
        if (!activeScroll) {
            return;
        }

        const scrollTrigger = scrollTriggerRef.current;
        const elapsed = frameTime - activeScroll.startedAt;
        const frameDuration = Math.max(0, frameTime - activeScroll.lastFrameAt);
        const ramp = Math.min(1, elapsed / KEY_SCROLL_RAMP_MS);
        const distance = activeScroll.step * KEY_SCROLL_SPEED * ramp * frameDuration / MILLISECONDS_PER_SECOND;
        const isPastEdge = !scrollTrigger
            || (activeScroll.step > 0 && window.scrollY >= scrollTrigger.end)
            || (activeScroll.step < 0 && window.scrollY <= scrollTrigger.start);

        if (isPastEdge) {
            stopKeyScroll();
            return;
        }

        window.scrollBy({ top: distance, behavior: "instant" });
        activeScroll.travelled += Math.abs(distance);
        activeScroll.lastFrameAt = frameTime;
        activeScroll.frameId = requestAnimationFrame(advanceKeyScroll);
    }, [scrollTriggerRef, stopKeyScroll]);

    const handleKeyDown = useCallback((event: KeyboardEvent) => {
        const step = JOURNEY_KEY_STEPS[event.code];
        if (step === undefined || isIgnoredKey(event) || !isJourneyInReach()) {
            return;
        }

        event.preventDefault();
        if (keyScroll.current?.code === event.code) {
            return;
        }

        stopKeyScroll();
        const now = performance.now();
        keyScroll.current = {
            code: event.code,
            step,
            startedAt: now,
            lastFrameAt: now,
            travelled: 0,
            frameId: requestAnimationFrame(advanceKeyScroll),
        };
    }, [isIgnoredKey, isJourneyInReach, stopKeyScroll, advanceKeyScroll]);

    const handleKeyUp = useCallback((event: KeyboardEvent) => {
        const activeScroll = keyScroll.current;
        if (activeScroll?.code !== event.code) {
            return;
        }

        stopKeyScroll();
        const remainingTap = KEY_TAP_DISTANCE - activeScroll.travelled;
        if (remainingTap > 0) {
            window.scrollBy({ top: activeScroll.step * remainingTap, behavior: scrollBehavior });
        }
    }, [stopKeyScroll, scrollBehavior]);

    const isEnabled = stopCount > 0;

    useEventListener("keydown", handleKeyDown, { isEnabled });
    useEventListener("keyup", handleKeyUp, { isEnabled });
    useEventListener("blur", stopKeyScroll, { isEnabled });

    useEffect(() => {
        return stopKeyScroll;
    }, [stopKeyScroll]);
};

export { useJourneyKeys };
export type { UseJourneyKeysParams };
