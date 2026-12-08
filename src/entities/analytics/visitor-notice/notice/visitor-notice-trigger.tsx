import { Popover } from "radix-ui";

import { cn } from "@shared/lib/utilities";
import { Text } from "@shared/ui-toolkit/typography";

import type { FC } from "react";


interface VisitorNoticeTriggerProps {
    children: string;
    className?: string;
}

const VisitorNoticeTrigger: FC<VisitorNoticeTriggerProps> = ({ children, className }) => {
    return (
        <Popover.Trigger asChild>
            <button
                type="button"
                className={cn(
                    "shrink-0 cursor-pointer border-none bg-transparent p-0 outline-none",
                    "focus-visible:ring-2 focus-visible:ring-accent/40",
                    className
                )}
            >
                <Text family="mono" size="xs" tone="muted" className="transition-colors hover:text-highlight">
                    {children}
                </Text>
            </button>
        </Popover.Trigger>
    );
};

VisitorNoticeTrigger.displayName = "VisitorNoticeTrigger";

export { VisitorNoticeTrigger };
export type { VisitorNoticeTriggerProps };
