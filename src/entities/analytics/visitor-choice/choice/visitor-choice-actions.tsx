import { cn } from "@shared/lib/utilities";

import type { FC, HTMLAttributes } from "react";


type VisitorChoiceActionsProps = HTMLAttributes<HTMLDivElement>;

const VisitorChoiceActions: FC<VisitorChoiceActionsProps> = ({ className, ...props }) => {
    return (
        <div className={cn("flex flex-wrap items-center gap-4", className)} {...props} />
    );
};

VisitorChoiceActions.displayName = "VisitorChoiceActions";

export { VisitorChoiceActions };
export type { VisitorChoiceActionsProps };
