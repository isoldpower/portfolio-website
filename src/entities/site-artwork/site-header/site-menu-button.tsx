import { cn } from "@shared/lib/utilities";
import { PlainText } from "@shared/ui-toolkit/typography";

import type { ButtonHTMLAttributes, Ref } from "react";


type SiteMenuButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "children"> & {
    ref?: Ref<HTMLButtonElement>;
    isOpen: boolean;
    label: string;
};

function SiteMenuButton({
    ref,
    isOpen,
    label,
    className,
    ...props
}: SiteMenuButtonProps) {
    return (
        <button
            ref={ref}
            type="button"
            aria-expanded={isOpen}
            className={cn(
                "shrink-0 px-1.5 py-1 font-mono text-sm text-accent lowercase",
                "aria-expanded:text-highlight",
                className
            )}
            {...props}
        >
            <PlainText>{label}</PlainText>
        </button>
    );
}

export { SiteMenuButton };
export type { SiteMenuButtonProps };
