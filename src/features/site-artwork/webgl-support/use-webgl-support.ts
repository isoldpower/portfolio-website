import { useCallback, useSyncExternalStore } from "react";


type UseWebglSupportReturn = boolean;

let detectedSupport: boolean | null = null;

const subscribeNowhere = (): (() => void) => {
    return () => undefined;
};

const assumeSupported = (): boolean => {
    return true;
};

const useWebglSupport = (): UseWebglSupportReturn => {
    const detectSupport = useCallback((): boolean => {
        if (detectedSupport !== null) {
            return detectedSupport;
        }

        try {
            const probeCanvas = document.createElement("canvas");
            const probeContext = probeCanvas.getContext("webgl2") ?? probeCanvas.getContext("webgl");
            probeContext?.getExtension("WEBGL_lose_context")?.loseContext();
            detectedSupport = probeContext !== null;
        } catch {
            detectedSupport = false;
        }

        return detectedSupport;
    }, []);

    return useSyncExternalStore(subscribeNowhere, detectSupport, assumeSupported);
};

export { useWebglSupport };
export type { UseWebglSupportReturn };
