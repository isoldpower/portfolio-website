import { createContext, useMemo } from "react";

import { useAnnouncedDemoSession } from "./use-announced-demo-session.ts";

import type { FC, ReactNode } from "react";
import type { DemoContextPayload } from "./types.ts";


const DemoContext = createContext<DemoContextPayload | null>(null);

interface DemoContextProviderProps {
    frameSource: string | null;
    children: ReactNode;
}

const DemoContextProvider: FC<DemoContextProviderProps> = ({ frameSource, children }) => {
    const demoSession = useAnnouncedDemoSession(frameSource);

    const contextValue = useMemo<DemoContextPayload>(() => ({
        demoSession
    }), [demoSession]);

    return (
        <DemoContext value={contextValue}>
            {children}
        </DemoContext>
    );
}

export { DemoContextProvider, DemoContext };
