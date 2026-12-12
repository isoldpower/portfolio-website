import { ProjectPage } from "@entities/projects/project-page";
import { ProjectRepoCard } from "@entities/projects/project-repo-card";
import { useTranslation } from "react-i18next";

import { useLocalize } from "@features/localization/localized-value";
import { useRepoCards } from "@features/projects/source-repos";
import { useTextCollapse } from "@features/projects/text-collapse";
import { ProjectCard } from "./card-item/project-card.tsx";
import { ProjectDescriptionGroup } from "./card-item/project-description-group.tsx";

import type { ProjectDetails } from "@entities/projects/model";


interface ProjectSidebarProps {
    project: ProjectDetails;
}

function ProjectSidebar({ project }: ProjectSidebarProps) {
    const localize = useLocalize();
    const repoCards = useRepoCards(project.sourceRepos);
    const reflection = localize(project.story.reflection);
    const reflectionCollapse = useTextCollapse();
    const { t } = useTranslation();

    return (
        <ProjectPage.Sidebar>
            <ProjectPage.SidebarHeader kicker="_t(project.kicker)">
                {project.title}
            </ProjectPage.SidebarHeader>
            {repoCards.length > 0 && (
                <ProjectRepoCard.List title="_t(project.sources)">
                    {repoCards.map((repo) => (
                        <ProjectCard repo={repo} key={repo.id} />
                    ))}
                </ProjectRepoCard.List>
            )}
            <ProjectDescriptionGroup project={project} />
            {reflection && (
                <ProjectPage.SidebarGroup>
                    <ProjectPage.SidebarSection
                        title="_t(project.reflection)"
                        contentRef={reflectionCollapse.contentRef}
                        contentId={reflectionCollapse.contentId}
                        isClamped={!reflectionCollapse.isExpanded}
                        action={reflectionCollapse.isOverflowing && (
                            <ProjectPage.SidebarToggle
                                aria-expanded={reflectionCollapse.isExpanded}
                                aria-controls={reflectionCollapse.contentId}
                                label={t(reflectionCollapse.isExpanded ? "project.read_less" : "project.read_more")}
                                onClick={reflectionCollapse.toggle}
                            />
                        )}
                    >
                        {reflection}
                    </ProjectPage.SidebarSection>
                </ProjectPage.SidebarGroup>
            )}
        </ProjectPage.Sidebar>
    );
}

export { ProjectSidebar };
export type { ProjectSidebarProps };
