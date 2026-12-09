import { cn } from "@shared/lib/utilities";

import { ProjectCardAction } from "./card/project-card-action.tsx";
import { ProjectCardDescription } from "./card/project-card-description.tsx";
import { ProjectCardImage } from "./card/project-card-image.tsx";
import { ProjectCardKind } from "./card/project-card-kind.tsx";
import { ProjectCardPlaceholderNote } from "./card/project-card-placeholder-note.tsx";
import { ProjectCardPlaceholderTitle } from "./card/project-card-placeholder-title.tsx";
import { ProjectCardPlaceholder } from "./card/project-card-placeholder.tsx";
import { ProjectCardPreview } from "./card/project-card-preview.tsx";
import { ProjectCardSketchButton } from "./card/project-card-sketch-button.tsx";
import { ProjectCardSketchLine } from "./card/project-card-sketch-line.tsx";
import { ProjectCardSketchPreview } from "./card/project-card-sketch-preview.tsx";
import { ProjectCardTech } from "./card/project-card-tech.tsx";
import { ProjectCardTitle } from "./card/project-card-title.tsx";

import type { ProjectCardActionProps } from "./card/project-card-action.tsx";
import type { ProjectCardDescriptionProps } from "./card/project-card-description.tsx";
import type { ProjectCardImageProps } from "./card/project-card-image.tsx";
import type { ProjectCardKindProps } from "./card/project-card-kind.tsx";
import type { ProjectCardPlaceholderNoteProps } from "./card/project-card-placeholder-note.tsx";
import type { ProjectCardPlaceholderTitleProps } from "./card/project-card-placeholder-title.tsx";
import type { ProjectCardPlaceholderProps } from "./card/project-card-placeholder.tsx";
import type { ProjectCardPreviewProps } from "./card/project-card-preview.tsx";
import type { ProjectCardSketchButtonProps } from "./card/project-card-sketch-button.tsx";
import type { ProjectCardSketchLineProps } from "./card/project-card-sketch-line.tsx";
import type { ProjectCardSketchPreviewProps } from "./card/project-card-sketch-preview.tsx";
import type { ProjectCardTechProps } from "./card/project-card-tech.tsx";
import type { ProjectCardTitleProps } from "./card/project-card-title.tsx";
import type { FC, ReactNode } from "react";


interface ProjectCardWireframe {
    isOnTablet: boolean;
    isOnDesktop: boolean;
}

interface ProjectCardProps {
    wireframe?: ProjectCardWireframe;
    children: ReactNode;
}

type ProjectCardObject = FC<ProjectCardProps> & {
    Preview: FC<ProjectCardPreviewProps>;
    Image: FC<ProjectCardImageProps>;
    Placeholder: FC<ProjectCardPlaceholderProps>;
    PlaceholderTitle: FC<ProjectCardPlaceholderTitleProps>;
    PlaceholderNote: FC<ProjectCardPlaceholderNoteProps>;
    Kind: FC<ProjectCardKindProps>;
    Title: FC<ProjectCardTitleProps>;
    Description: FC<ProjectCardDescriptionProps>;
    Tech: FC<ProjectCardTechProps>;
    Action: FC<ProjectCardActionProps>;
    SketchPreview: FC<ProjectCardSketchPreviewProps>;
    SketchLine: FC<ProjectCardSketchLineProps>;
    SketchButton: FC<ProjectCardSketchButtonProps>;
};

const ProjectCard: ProjectCardObject = ({ wireframe, children }) => {
    const isWireframe = wireframe !== undefined;

    return (
        <li
            aria-hidden={isWireframe || undefined}
            inert={isWireframe}
            className={cn(
                "min-w-0",
                isWireframe && "max-sm:hidden",
                wireframe && !wireframe.isOnTablet && "sm:max-lg:hidden",
                wireframe && !wireframe.isOnDesktop && "lg:hidden"
            )}
        >
            <article
                className={cn(
                    "flex h-full flex-col gap-3 border bg-background p-4",
                    isWireframe ? "border-dashed border-accent/40" : "border-accent"
                )}
            >
                {children}
            </article>
        </li>
    );
};

ProjectCard.Preview = ProjectCardPreview;
ProjectCard.Image = ProjectCardImage;
ProjectCard.Placeholder = ProjectCardPlaceholder;
ProjectCard.PlaceholderTitle = ProjectCardPlaceholderTitle;
ProjectCard.PlaceholderNote = ProjectCardPlaceholderNote;
ProjectCard.Kind = ProjectCardKind;
ProjectCard.Title = ProjectCardTitle;
ProjectCard.Description = ProjectCardDescription;
ProjectCard.Tech = ProjectCardTech;
ProjectCard.Action = ProjectCardAction;
ProjectCard.SketchPreview = ProjectCardSketchPreview;
ProjectCard.SketchLine = ProjectCardSketchLine;
ProjectCard.SketchButton = ProjectCardSketchButton;
ProjectCard.displayName = "ProjectCard";

export { ProjectCard };
export type { ProjectCardProps, ProjectCardWireframe };
