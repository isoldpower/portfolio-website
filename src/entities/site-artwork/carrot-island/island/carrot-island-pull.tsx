import { cn } from "@shared/lib/utilities";

import { useRabbitFrame } from "./use-rabbit-frame.ts";

import type { ButtonHTMLAttributes, FC } from "react";


type CarrotIslandPullProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type">;

const CarrotIslandPull: FC<CarrotIslandPullProps> = ({ className, style, ...props }) => {
    const { frameStyle } = useRabbitFrame();

    return (
        <button
            type="button"
            className={cn("absolute cursor-pointer disabled:cursor-default", className)}
            style={{ ...frameStyle, ...style }}
            {...props}
        />
    );
};

CarrotIslandPull.displayName = "CarrotIslandPull";

export { CarrotIslandPull };
export type { CarrotIslandPullProps };
