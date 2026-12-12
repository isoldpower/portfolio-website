import { useCallback, useMemo, useState } from "react";


interface UseLoadAttemptsReturn {
    attempt: number;
    retry: () => void;
}

const useLoadAttempts = (): UseLoadAttemptsReturn => {
    const [attempt, setAttempt] = useState(0);

    const retry = useCallback(() => {
        setAttempt((previousAttempt) => {
            return previousAttempt + 1;
        });
    }, []);

    return useMemo(() => {
        return { attempt, retry };
    }, [attempt, retry]);
};

export { useLoadAttempts };
export type { UseLoadAttemptsReturn };
