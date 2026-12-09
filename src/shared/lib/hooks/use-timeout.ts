import { useCallback, useEffect, useMemo, useRef } from "react";


interface UseTimeoutReturn {
    schedule: (callback: () => void, delayMs: number) => void;
    cancel: () => void;
}

const useTimeout = (): UseTimeoutReturn => {
    const pendingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const cancel = useCallback(() => {
        clearTimeout(pendingTimer.current);
        pendingTimer.current = undefined;
    }, []);

    const schedule = useCallback((callback: () => void, delayMs: number) => {
        clearTimeout(pendingTimer.current);
        pendingTimer.current = setTimeout(callback, delayMs);
    }, []);

    useEffect(() => {
        return cancel;
    }, [cancel]);

    return useMemo(() => {
        return { schedule, cancel };
    }, [schedule, cancel]);
};

export { useTimeout };
export type { UseTimeoutReturn };
