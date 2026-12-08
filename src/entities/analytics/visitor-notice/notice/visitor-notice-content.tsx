import { Popover } from "radix-ui";

import { cn } from "@shared/lib/utilities";

import type { FC, ReactNode } from "react";


interface VisitorNoticeContentProps {
    children: ReactNode;
    label: string;
    className?: string;
}

const VisitorNoticeContent: FC<VisitorNoticeContentProps> = ({ children, label, className }) => {
    return (
        <Popover.Portal>
            <Popover.Content
                side="top"
                align="end"
                sideOffset={10}
                collisionPadding={12}
                aria-label={label}
                className={cn(
                    "layer-overlay flex w-[min(24rem,calc(100vw-1.5rem))] flex-col gap-3",
                    "border border-accent bg-surface px-4 py-3 outline-none",
                    className
                )}
            >
                {children}
            </Popover.Content>
        </Popover.Portal>
    );
};

VisitorNoticeContent.displayName = "VisitorNoticeContent";

export { VisitorNoticeContent };
export type { VisitorNoticeContentProps };
