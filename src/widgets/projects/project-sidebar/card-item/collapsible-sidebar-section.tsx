import { useTranslation } from "react-i18next";

import { ProjectPage } from "@entities/projects/project-page";
import { useTextCollapse } from "@features/projects/text-collapse";

import type { FC } from "react";


interface CollapsibleSidebarSectionProps {
    title: string;
    children: string;
}

const CollapsibleSidebarSection: FC<CollapsibleSidebarSectionProps> = ({ title, children }) => {
    const { t } = useTranslation();
    const textCollapse = useTextCollapse();

    return (
        <ProjectPage.SidebarSection
            title={title}
            contentRef={textCollapse.contentRef}
            contentId={textCollapse.contentId}
            isClamped={!textCollapse.isExpanded}
            action={textCollapse.isOverflowing && (
                <ProjectPage.SidebarToggle
                    aria-expanded={textCollapse.isExpanded}
                    aria-controls={textCollapse.contentId}
                    label={t(textCollapse.isExpanded ? "project.read_less" : "project.read_more")}
                    onClick={textCollapse.toggle}
                />
            )}
        >
            {children}
        </ProjectPage.SidebarSection>
    );
};

export { CollapsibleSidebarSection };
export type { CollapsibleSidebarSectionProps };
