import { useCallback, useEffect, useMemo, useState } from "react";
import { preconnect } from "react-dom";

import { RETRY_PARAM, STARTUP_HOLD_MS, STARTUP_PROGRESS } from "./constants.ts";
import { useLoadAttempts } from "./use-load-attempts.ts";
import { useLoadFailure } from "./use-load-failure.ts";
import { useLoadingProgress } from "./use-loading-progress.ts";
import { useVisibilityLatch } from "./use-visibility-latch.ts";

import type { LoadTimeout } from "./use-load-failure.ts";
import type { FrameLoaderStage } from "@entities/integrations/project-frame";
import type { RefCallback } from "react";


interface UseFrameLoadingParams {
    src: string;
    address: string;
    onTimeout?: (timeout: LoadTimeout) => void;
}

interface UseFrameLoadingReturn {
    stageRef: RefCallback<HTMLDivElement>;
    frameSrc: string | undefined;
    attempt: number;
    progress: number;
    stage: FrameLoaderStage;
    host: string;
    isHidden: boolean;
    isSettled: boolean;
    isFailed: boolean;
    handleLoad: () => void;
    retry: () => void;
}

const useFrameLoading = ({ src, address, onTimeout }: UseFrameLoadingParams): UseFrameLoadingReturn => {
    const visibility = useVisibilityLatch<HTMLDivElement>();
    const { attempt, retry } = useLoadAttempts();
    const [loadedSrc, setLoadedSrc] = useState<string | undefined>(undefined);
    const [startedSrc, setStartedSrc] = useState<string | undefined>(undefined);

    const frameHost = useMemo(() => {
        try {
            return new URL(address).host;
        } catch {
            return address;
        }
    }, [address]);

    const attemptSrc = useMemo(() => {
        if (attempt === 0) {
            return src;
        }

        try {
            const retryUrl = new URL(src);
            retryUrl.searchParams.set(RETRY_PARAM, String(attempt));
            return retryUrl.toString();
        } catch {
            return src;
        }
    }, [src, attempt]);

    const frameSrc = visibility.hasEntered ? attemptSrc : undefined;
    const isLoaded = frameSrc !== undefined && loadedSrc === frameSrc;
    const isStarted = isLoaded && startedSrc === frameSrc;
    const loadingProgress = useLoadingProgress({ key: frameSrc, isLoaded: isStarted });
    const isFailed = useLoadFailure({ key: frameSrc, isLoaded, attempt, retry, onTimeout });

    const frameOrigin = useMemo(() => {
        try {
            return new URL(address).origin;
        } catch {
            return null;
        }
    }, [address]);

    useEffect(() => {
        if (frameOrigin) {
            preconnect(frameOrigin);
        }
    }, [frameOrigin]);

    useEffect(() => {
        if (!isLoaded || frameSrc === undefined) {
            return;
        }

        const startupTimer = setTimeout(() => {
            setStartedSrc(frameSrc);
        }, STARTUP_HOLD_MS);

        return () => {
            clearTimeout(startupTimer);
        };
    }, [isLoaded, frameSrc]);

    const handleLoad = useCallback(() => {
        if (frameSrc !== undefined) {
            setLoadedSrc(frameSrc);
        }
    }, [frameSrc]);

    const stageOf = useCallback((): FrameLoaderStage => {
        if (frameSrc === undefined) {
            return "waiting";
        }
        if (isFailed) {
            return "failed";
        }
        if (isLoaded && !isStarted) {
            return "starting";
        }

        return loadingProgress.stage;
    }, [frameSrc, isFailed, isLoaded, isStarted, loadingProgress.stage]);

    return useMemo(() => {
        return {
            ...loadingProgress,
            progress: isLoaded && !isStarted ? Math.max(loadingProgress.progress, STARTUP_PROGRESS) : loadingProgress.progress,
            stage: stageOf(),
            stageRef: visibility.ref,
            frameSrc,
            attempt,
            host: frameHost,
            isFailed,
            handleLoad,
            retry,
        };
    }, [loadingProgress, isLoaded, isStarted, stageOf, visibility.ref, frameSrc, attempt, frameHost, isFailed, handleLoad, retry]);
};

export { useFrameLoading };
export type { UseFrameLoadingParams, UseFrameLoadingReturn };
