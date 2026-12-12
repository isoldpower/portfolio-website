import type { FC, ReactNode } from "react";


interface FallbackScreenActionsProps {
    children: ReactNode;
}

const FallbackScreenActions: FC<FallbackScreenActionsProps> = ({ children }) => {
    return (
        <div className="mt-6 flex flex-wrap items-center gap-3">
            {children}
        </div>
    );
};

FallbackScreenActions.displayName = "FallbackScreenActions";

export { FallbackScreenActions };
export type { FallbackScreenActionsProps };
