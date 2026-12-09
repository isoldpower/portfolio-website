import type { ReactNode } from "react";


type Falsy = false | 0 | "" | null | undefined;

const UNKNOWN_ERROR_MESSAGE = "Anonymous Error";

interface RenderTopologyFx<T> {
    children: ((topology: Exclude<T, Falsy>) => ReactNode) | ReactNode;
    topology: T | null;
    isPending: boolean;
    isError: boolean;
    error: { message: string } | null;
    pendingFallback: ReactNode;
    renderError: (message: string) => ReactNode;
}

function RenderTopologyFx<T>({
    isPending,
    isError,
    error,
    topology,
    pendingFallback,
    renderError,
    children
}: RenderTopologyFx<T>) {
    if (isPending) {
        return pendingFallback;
    } else if (isError || !topology) {
        return renderError(error?.message ?? UNKNOWN_ERROR_MESSAGE);
    }

    return typeof children === 'function'
        ? children(topology as Exclude<T, Falsy>)
        : children;
}

export { RenderTopologyFx };
