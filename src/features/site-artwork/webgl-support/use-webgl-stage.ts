import { useCallback, useEffect, useMemo, useState } from "react";

import { useWebglSupport } from "./use-webgl-support.ts";


interface WebglCreatedState {
    gl: { domElement: HTMLCanvasElement };
}

interface UseWebglStageParams {
    onFailure: () => void;
}

interface UseWebglStageReturn {
    isRenderable: boolean;
    markFailed: () => void;
    handleCreated: (state: WebglCreatedState) => void;
}

const useWebglStage = ({ onFailure }: UseWebglStageParams): UseWebglStageReturn => {
    const isSupported = useWebglSupport();
    const [hasFailed, setHasFailed] = useState(false);

    const markFailed = useCallback(() => {
        setHasFailed(true);
        onFailure();
    }, [onFailure]);

    const handleContextLost = useCallback((event: Event) => {
        event.preventDefault();
        markFailed();
    }, [markFailed]);

    const handleCreated = useCallback(({ gl }: WebglCreatedState) => {
        gl.domElement.addEventListener("webglcontextlost", handleContextLost, { once: true });
    }, [handleContextLost]);

    useEffect(() => {
        if (!isSupported) {
            onFailure();
        }
    }, [isSupported, onFailure]);

    const isRenderable = isSupported && !hasFailed;

    return useMemo(() => {
        return { isRenderable, markFailed, handleCreated };
    }, [isRenderable, markFailed, handleCreated]);
};

export { useWebglStage };
export type { UseWebglStageParams, UseWebglStageReturn, WebglCreatedState };
