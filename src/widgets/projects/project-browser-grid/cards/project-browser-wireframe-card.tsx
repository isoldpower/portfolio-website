import { ProjectCard } from "@entities/projects/project-card";

import type { BrowserWireframeSlot } from "@features/projects/project-browser";


interface ProjectBrowserWireframeCardProps {
    wireframeSlot: BrowserWireframeSlot;
}

function ProjectBrowserWireframeCard({ wireframeSlot }: ProjectBrowserWireframeCardProps) {
    return (
        <ProjectCard wireframe={wireframeSlot}>
            <ProjectCard.SketchPreview />
            <ProjectCard.Kind>
                <ProjectCard.SketchLine className="w-1/4" />
            </ProjectCard.Kind>
            <ProjectCard.Title>
                <ProjectCard.SketchLine className="w-3/5" />
            </ProjectCard.Title>
            <ProjectCard.Description>
                <ProjectCard.SketchLine />
                <ProjectCard.SketchLine className="w-11/12" />
                <ProjectCard.SketchLine className="w-2/3" />
            </ProjectCard.Description>
            <ProjectCard.Tech>
                <ProjectCard.SketchLine className="w-4/5" />
            </ProjectCard.Tech>
            <ProjectCard.Action>
                <ProjectCard.SketchButton />
            </ProjectCard.Action>
        </ProjectCard>
    );
}

export { ProjectBrowserWireframeCard };
export type { ProjectBrowserWireframeCardProps };
