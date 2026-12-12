import { useEffect, useState } from "react";

import { ATTEMPT_TIMEOUT_MS, AUTO_RETRIES } from "./constants.ts";


interface LoadTimeout {
    attempt: number;
    isFinal: boolean;
    timeoutMs: number;
}

interface UseLoadFailureParams {
    key: string | undefined;
    isLoaded: boolean;
    attempt: number;
    retry: () => void;
    onTimeout?: (timeout: LoadTimeout) => void;
}

type UseLoadFailureReturn = boolean;

const useLoadFailure = ({
    key,
    isLoaded,
    attempt,
    retry,
    onTimeout
}: UseLoadFailureParams): UseLoadFailureReturn => {
    const [failedAttempt, setFailedAttempt] = useState<number | null>(null);

    useEffect(() => {
        if (key === undefined || isLoaded) {
            return;
        }

        const attemptTimer = setTimeout(() => {
            const isFinal = attempt >= AUTO_RETRIES;
            onTimeout?.({ attempt, isFinal, timeoutMs: ATTEMPT_TIMEOUT_MS });
            if (!isFinal) {
                retry();
                return;
            }

            setFailedAttempt(attempt);
        }, ATTEMPT_TIMEOUT_MS);

        return () => {
            clearTimeout(attemptTimer);
        };
    }, [key, isLoaded, attempt, retry, onTimeout]);

    return failedAttempt === attempt && !isLoaded;
};

export { useLoadFailure };
export type { LoadTimeout, UseLoadFailureParams, UseLoadFailureReturn };
