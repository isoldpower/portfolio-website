import { cn } from "@shared/lib/utilities";

import { VisitorChoiceAction } from "./choice/visitor-choice-action.tsx";
import { VisitorChoiceActions } from "./choice/visitor-choice-actions.tsx";
import { VisitorChoiceCursor } from "./choice/visitor-choice-cursor.tsx";
import { VisitorChoiceMessage } from "./choice/visitor-choice-message.tsx";

import type { VisitorChoiceActionProps } from "./choice/visitor-choice-action.tsx";
import type { VisitorChoiceActionsProps } from "./choice/visitor-choice-actions.tsx";
import type { VisitorChoiceCursorProps } from "./choice/visitor-choice-cursor.tsx";
import type { VisitorChoiceMessageProps } from "./choice/visitor-choice-message.tsx";
import type { FC, HTMLAttributes } from "react";


type VisitorChoiceProps = HTMLAttributes<HTMLElement>;

type VisitorChoiceObject = FC<VisitorChoiceProps> & {
    Message: FC<VisitorChoiceMessageProps>;
    Actions: FC<VisitorChoiceActionsProps>;
    Action: FC<VisitorChoiceActionProps>;
    Cursor: FC<VisitorChoiceCursorProps>;
};

const VisitorChoice: VisitorChoiceObject = ({ className, ...props }) => {
    return (
        <section
            className={cn(
                "fixed right-3 bottom-[calc(var(--spacing-footer)+0.75rem)] left-3 layer-overlay",
                "flex flex-col gap-3 border border-accent bg-surface px-4 py-3",
                "sm:right-auto sm:max-w-sm",
                className
            )}
            {...props}
        />
    );
};

VisitorChoice.Message = VisitorChoiceMessage;
VisitorChoice.Actions = VisitorChoiceActions;
VisitorChoice.Action = VisitorChoiceAction;
VisitorChoice.Cursor = VisitorChoiceCursor;
VisitorChoice.displayName = "VisitorChoice";

export { VisitorChoice };
export type { VisitorChoiceProps };
