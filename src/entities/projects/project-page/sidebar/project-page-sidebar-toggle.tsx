import { cn } from "@shared/lib/utilities";
import { PlainText } from "@shared/ui-toolkit/typography";

import type { ButtonHTMLAttributes, FC } from "react";


type ProjectPageSidebarToggleProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "children"> & {
    label: string;
};

const ProjectPageSidebarToggle: FC<ProjectPageSidebarToggleProps> = ({ label, className, ...props }) => {
    return (
        <button
            type="button"
            className={cn("self-start font-mono text-sm text-accent lowercase hover:text-highlight", className)}
            {...props}
        >
            <PlainText>{label}</PlainText>
        </button>
    );
};

ProjectPageSidebarToggle.displayName = "ProjectPageSidebarToggle";

export { ProjectPageSidebarToggle };
export type { ProjectPageSidebarToggleProps };
