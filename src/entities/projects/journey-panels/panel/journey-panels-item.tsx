import { cn } from "@shared/lib/utilities";

import type { FC, ReactNode } from "react";


interface JourneyPanelsItemProps {
    index: number;
    restOffset: number;
    isLive: boolean;
    children: ReactNode;
}

const JourneyPanelsItem: FC<JourneyPanelsItemProps> = ({
    index,
    restOffset,
    isLive,
    children
}) => {
    return (
        <article
            data-journey-panel={index}
            aria-hidden={!isLive}
            inert={!isLive}
            className={cn(
                "absolute inset-0 grid content-start gap-4 opacity-0",
                "sm:grid-cols-[minmax(0,1fr)_minmax(auto,1fr)] sm:content-center sm:items-center sm:gap-6 lg:gap-10",
                !isLive && "pointer-events-none"
            )}
            style={{ transform: `translate3d(0, ${String(restOffset)}px, 0)` }}
        >
            {children}
        </article>
    );
};

JourneyPanelsItem.displayName = "JourneyPanelsItem";

export { JourneyPanelsItem };
export type { JourneyPanelsItemProps };
