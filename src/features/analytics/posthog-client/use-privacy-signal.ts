import { useCallback } from "react";


type PrivacyAwareNavigator = Navigator & {
    globalPrivacyControl?: boolean;
};

type UsePrivacySignalReturn = () => boolean;

const usePrivacySignal = (): UsePrivacySignalReturn => {
    return useCallback((): boolean => {
        return (navigator as PrivacyAwareNavigator).globalPrivacyControl === true;
    }, []);
};

export { usePrivacySignal };
export type { UsePrivacySignalReturn };
