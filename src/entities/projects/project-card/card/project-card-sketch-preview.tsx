import type { FC } from "react";


type ProjectCardSketchPreviewProps = Record<never, never>;

const ProjectCardSketchPreview: FC<ProjectCardSketchPreviewProps> = () => {
    return (
        <div className="relative h-37.5 border border-dashed border-accent/40">
            <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 size-full stroke-accent/25"
            >
                <line x1="0" y1="0" x2="100" y2="100" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                <line x1="100" y1="0" x2="0" y2="100" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
            </svg>
        </div>
    );
};

ProjectCardSketchPreview.displayName = "ProjectCardSketchPreview";

export { ProjectCardSketchPreview };
export type { ProjectCardSketchPreviewProps };
