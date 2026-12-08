import type { CSSProperties, FC, ReactNode } from "react";


interface JourneySceneFloorProps {
    level: number;
    children: ReactNode;
}

const JourneySceneFloor: FC<JourneySceneFloorProps> = ({ level, children }) => {
    return (
        <div
            data-journey-floor={level}
            className="absolute inset-x-0 h-full top-[calc(var(--level)*var(--floor-height)*1px)]"
            style={{ "--level": level } as CSSProperties}
        >
            {children}
        </div>
    );
};

JourneySceneFloor.displayName = "JourneySceneFloor";

export { JourneySceneFloor };
export type { JourneySceneFloorProps };
