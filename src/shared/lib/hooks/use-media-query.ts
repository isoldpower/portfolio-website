import { useCallback, useSyncExternalStore } from "react";


const useMediaQuery = (query: string): boolean => {
    const subscribe = useCallback((onChange: () => void) => {
        const mediaQueryList = window.matchMedia(query);
        mediaQueryList.addEventListener("change", onChange);

        return () => {
            mediaQueryList.removeEventListener("change", onChange);
        };
    }, [query]);

    const readMatch = useCallback(() => {
        return window.matchMedia(query).matches;
    }, [query]);

    const readServerMatch = useCallback(() => {
        return false;
    }, []);

    return useSyncExternalStore(subscribe, readMatch, readServerMatch);
};

export { useMediaQuery };
