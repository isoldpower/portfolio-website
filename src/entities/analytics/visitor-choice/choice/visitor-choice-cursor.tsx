import { cn } from "@shared/lib/utilities";

import type { FC, HTMLAttributes } from "react";


type VisitorChoiceCursorProps = Omit<HTMLAttributes<HTMLSpanElement>, "children">;

const VisitorChoiceCursor: FC<VisitorChoiceCursorProps> = ({ className, ...props }) => {
    return (
        <span
            aria-hidden="true"
            className={cn("ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-accent", className)}
            {...props}
        />
    );
};

VisitorChoiceCursor.displayName = "VisitorChoiceCursor";

export { VisitorChoiceCursor };
export type { VisitorChoiceCursorProps };
