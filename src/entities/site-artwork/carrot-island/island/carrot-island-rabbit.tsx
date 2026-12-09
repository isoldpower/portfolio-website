import { cn } from "@shared/lib/utilities";

import { useRabbitFrame } from "./use-rabbit-frame.ts";

import type { FC } from "react";


type CarrotState = "buried" | "pulled";

interface CarrotIslandRabbitProps {
    carrot: CarrotState;
    label: string;
}

const CarrotIslandRabbit: FC<CarrotIslandRabbitProps> = ({ carrot, label }) => {
    const { frameStyle, struggleStyle, pullStyle } = useRabbitFrame();
    const isPulled = carrot === "pulled";

    return (
        <div role="img" aria-label={label} className="pointer-events-none absolute -scale-x-100" style={frameStyle}>
            <div
                className={cn(
                    "absolute inset-0 [image-rendering:pixelated]",
                    isPulled ? "opacity-0" : "motion-safe:animate-journey-carrot"
                )}
                style={struggleStyle}
            />
            <div
                className={cn(
                    "absolute inset-0 [image-rendering:pixelated]",
                    isPulled
                        ? "motion-safe:animate-journey-carrot-pull motion-reduce:[background-position-x:var(--strip-end)]"
                        : "opacity-0"
                )}
                style={pullStyle}
            />
        </div>
    );
};

CarrotIslandRabbit.displayName = "CarrotIslandRabbit";

export { CarrotIslandRabbit };
export type { CarrotIslandRabbitProps, CarrotState };
