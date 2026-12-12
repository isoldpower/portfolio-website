import { cn } from "@shared/lib/utilities";
import { PlainText, Text } from "@shared/ui-toolkit/typography";

import type { HTMLAttributes } from "react";


type SiteMenuItemProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
    index: number;
    children: string;
};

function SiteMenuItem({
    index,
    className,
    children,
    ...props
}: SiteMenuItemProps) {
    return (
        <PlainText className={cn("flex items-baseline gap-4 py-2", className)} {...props}>
            <Text tone="subtle" size="sm" aria-hidden="true">{String(index + 1).padStart(2, "0")}</Text>
            <Text tone="highlight" weight="bold">{children}</Text>
        </PlainText>
    );
}

export { SiteMenuItem };
export type { SiteMenuItemProps };
