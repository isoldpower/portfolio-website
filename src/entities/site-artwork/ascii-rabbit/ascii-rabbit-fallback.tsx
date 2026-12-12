import { cn } from "@shared/lib/utilities";

import type { ImgHTMLAttributes } from "react";


type AsciiRabbitFallbackProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">;

function AsciiRabbitFallback({
    className,
    ...props
}: AsciiRabbitFallbackProps) {
    return (
        <img
            src="/images/hero/ascii-rabbit.webp"
            alt=""
            width={790}
            height={988}
            decoding="async"
            draggable={false}
            className={cn(
                "pointer-events-none absolute inset-0 block size-full object-contain",
                "drop-shadow-[0_0_3px_rgb(102_153_255/0.5)]",
                className
            )}
            {...props}
        />
    );
}

export { AsciiRabbitFallback };
export type { AsciiRabbitFallbackProps };
