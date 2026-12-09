import { useEffect } from "react";


interface UseEventListenerOptions {
    target?: () => EventTarget | null;
    isEnabled?: boolean;
    isPassive?: boolean;
}

const windowTarget = (): EventTarget => {
    return window;
};

const useEventListener = <TType extends keyof WindowEventMap>(
    type: TType,
    handler: (event: WindowEventMap[TType]) => void,
    { target = windowTarget, isEnabled = true, isPassive }: UseEventListenerOptions = {}
): void => {
    useEffect(() => {
        const eventTarget = isEnabled ? target() : null;
        if (!eventTarget) {
            return undefined;
        }

        const listener = (event: Event) => {
            handler(event as WindowEventMap[TType]);
        };

        eventTarget.addEventListener(type, listener, { passive: isPassive });

        return () => {
            eventTarget.removeEventListener(type, listener);
        };
    }, [type, handler, target, isEnabled, isPassive]);
};

export { useEventListener };
export type { UseEventListenerOptions };
