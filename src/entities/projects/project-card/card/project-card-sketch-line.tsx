import { cn } from "@shared/lib/utilities";

import type { FC } from "react";


interface ProjectCardSketchLineProps {
    className?: string;
}

const ProjectCardSketchLine: FC<ProjectCardSketchLineProps> = ({ className }) => {
    return (
        <span className="flex h-lh items-center">
            <span
                className={cn(
                    "block h-[0.45lh] w-full border border-dashed border-accent/40",
                    className
                )}
            />
        </span>
    );
};

ProjectCardSketchLine.displayName = "ProjectCardSketchLine";

export { ProjectCardSketchLine };
export type { ProjectCardSketchLineProps };
