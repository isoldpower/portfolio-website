import { cn } from "@shared/lib/utilities";
import { PlainText } from "@shared/ui-toolkit/typography";

import type { ButtonHTMLAttributes, FC } from "react";


type JourneyButtonProps = ButtonHTMLAttributes<HTMLElement> & {
    as?: "a" | "button" | "span";
    href?: string;
    target?: string;
    rel?: string;
};

const JourneyButton: FC<JourneyButtonProps> = ({ as = "span", className, children, ...props }) => {
    const Element = as;

    return (
        <Element
            className={cn(
                "inline-block cursor-pointer border border-accent bg-background",
                "px-4.5 py-2.5 font-mono text-accent no-underline",
                className
            )}
            {...props}
        >
            <PlainText>{children}</PlainText>
        </Element>
    );
};

JourneyButton.displayName = "JourneyButton";

export { JourneyButton };
export type { JourneyButtonProps };
