import { cn } from "@shared/lib/utilities";
import { Text } from "@shared/ui-toolkit/typography";

import type { FC, ReactNode, Ref } from "react";


interface ProjectPageSidebarSectionProps {
    title: ReactNode;
    children: ReactNode;
    contentRef?: Ref<HTMLElement>;
    contentId?: string;
    isClamped?: boolean;
    action?: ReactNode;
}

const ProjectPageSidebarSection: FC<ProjectPageSidebarSectionProps> = ({
    title,
    children,
    contentRef,
    contentId,
    isClamped = false,
    action,
}) => {
    return (
        <section className="flex flex-col gap-2">
            <Text as="h2" size="md" weight="bold" tone="accent" className="m-0">
                {title}
            </Text>
            <Text
                ref={contentRef}
                id={contentId}
                as="p"
                family="mono"
                size="sm"
                tone="strong"
                className={cn("m-0 leading-[1.7] whitespace-pre-line", isClamped && "line-clamp-8")}
            >
                {children}
            </Text>
            {action}
        </section>
    );
};

ProjectPageSidebarSection.displayName = "ProjectPageSidebarSection";

export { ProjectPageSidebarSection };
export type { ProjectPageSidebarSectionProps };
