import { cn } from "@shared/lib/utilities";

import type { FC, ReactNode } from "react";


interface JourneyProjectInfoTechListProps {
    children: ReactNode;
}

const JourneyProjectInfoTechList: FC<JourneyProjectInfoTechListProps> = ({ children }) => {
    return (
        <ul
            className={cn(
                "m-0 mb-3.5 flex list-none flex-wrap gap-1.75 p-0 lg:mb-5.5",
                "max-sm:max-h-[calc(var(--text-2xs)*var(--text-2xs--line-height)+0.75rem)] max-sm:overflow-hidden"
            )}
        >
            {children}
        </ul>
    );
};

JourneyProjectInfoTechList.displayName = "JourneyProjectInfoTechList";

export { JourneyProjectInfoTechList };
export type { JourneyProjectInfoTechListProps };
