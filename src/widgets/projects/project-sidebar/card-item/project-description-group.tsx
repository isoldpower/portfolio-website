import { ProjectPage } from "@entities/projects/project-page";
import { useLocalize } from "@features/localization/localized-value";

import { CollapsibleSidebarSection } from "./collapsible-sidebar-section.tsx";

import type { FC } from "react";
import type { ProjectDetails } from "@entities/projects/model";


interface ProjectDescriptionGroupProps {
    project: ProjectDetails;
}

const ProjectDescriptionGroup: FC<ProjectDescriptionGroupProps> = ({ project }) => {
    const localize = useLocalize();
    const roles = localize(project.story.roles);
    const context = localize(project.story.context);

    return (roles || context) && (
        <ProjectPage.SidebarGroup>
            {roles && (
                <CollapsibleSidebarSection title="_t(project.roles)">
                    {roles}
                </CollapsibleSidebarSection>
            )}
            {context && (
                <CollapsibleSidebarSection title="_t(project.context)">
                    {context}
                </CollapsibleSidebarSection>
            )}
        </ProjectPage.SidebarGroup>
    );
}

export { ProjectDescriptionGroup };