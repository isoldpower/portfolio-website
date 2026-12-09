import { cn } from "@shared/lib/utilities";
import { Text } from "@shared/ui-toolkit/typography";

import type { ButtonHTMLAttributes, FC } from "react";


type VisitorChoiceActionProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
    isPrimary?: boolean;
};

const VisitorChoiceAction: FC<VisitorChoiceActionProps> = ({
    className,
    children,
    isPrimary = false,
    ...props
}) => {
    return (
        <button
            type="button"
            className={cn(
                "cursor-pointer border-none bg-transparent p-0 py-1 text-left",
                className
            )}
            {...props}
        >
            <Text family="mono" size="sm" tone={isPrimary ? "highlight" : "muted"}>
                {children}
            </Text>
        </button>
    );
};

VisitorChoiceAction.displayName = "VisitorChoiceAction";

export { VisitorChoiceAction };
export type { VisitorChoiceActionProps };
