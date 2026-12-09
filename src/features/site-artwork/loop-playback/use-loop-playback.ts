import { useCallback } from "react";

import { useIntersectionRef, usePrefersReducedMotion } from "@shared/lib/hooks";

import { VISIBLE_THRESHOLD } from "./constants.ts";

import type { RefCallback } from "react";


type UseLoopPlaybackReturn = RefCallback<HTMLVideoElement>;

const useLoopPlayback = (): UseLoopPlaybackReturn => {
    const isReducedMotion = usePrefersReducedMotion();

    const playVideo = useCallback((videoElement: HTMLVideoElement) => {
        void videoElement.play().catch(() => {
            return undefined;
        });
    }, []);

    const playWhileVisible = useCallback((visibilityEntry: IntersectionObserverEntry, videoElement: HTMLVideoElement) => {
        videoElement.muted = true;

        if (visibilityEntry.isIntersecting && !isReducedMotion) {
            playVideo(videoElement);
            return;
        }

        videoElement.pause();
    }, [isReducedMotion, playVideo]);

    return useIntersectionRef<HTMLVideoElement>({ onChange: playWhileVisible, threshold: VISIBLE_THRESHOLD });
};

export { useLoopPlayback };
export type { UseLoopPlaybackReturn };
