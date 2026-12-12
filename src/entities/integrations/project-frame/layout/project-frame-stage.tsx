import type { FC, ReactNode, Ref } from "react";


interface ProjectFrameStageProps {
    ref?: Ref<HTMLDivElement>;
    children: ReactNode;
}

const ProjectFrameStage: FC<ProjectFrameStageProps> = ({ ref, children }) => {
    return (
        <div ref={ref} className="relative">
            {children}
        </div>
    );
};

ProjectFrameStage.displayName = "ProjectFrameStage";

export { ProjectFrameStage };
export type { ProjectFrameStageProps };
