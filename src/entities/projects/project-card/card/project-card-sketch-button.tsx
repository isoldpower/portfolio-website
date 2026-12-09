import type { FC } from "react";


type ProjectCardSketchButtonProps = Record<never, never>;

const ProjectCardSketchButton: FC<ProjectCardSketchButtonProps> = () => {
    return (
        <span className="inline-block w-24 border border-dashed border-accent/40 px-4 py-2 font-mono text-sm">
            &nbsp;
        </span>
    );
};

ProjectCardSketchButton.displayName = "ProjectCardSketchButton";

export { ProjectCardSketchButton };
export type { ProjectCardSketchButtonProps };
