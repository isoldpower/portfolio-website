import { cn } from "@shared/lib/utilities";
import { PlainText, Text } from "@shared/ui-toolkit/typography";

import type { FC, ReactNode } from "react";


interface ProjectFrameFailureProps {
    title: ReactNode;
    note?: ReactNode;
    children: ReactNode;
}

const ProjectFrameFailure: FC<ProjectFrameFailureProps> = ({ title, note, children }) => {
    return (
        <div
            role="alert"
            className={cn(
                "absolute inset-px flex flex-col items-center justify-center gap-4 bg-background px-4",
                "text-center font-mono text-sm text-foreground"
            )}
        >
            <Text tone="negative" className="[text-shadow:var(--text-shadow-soft)]">
                <PlainText aria-hidden="true">{"> "}</PlainText>
                <PlainText>{title}</PlainText>
            </Text>
            {note && (
                <Text tone="subtle" className="max-w-md">
                    {note}
                </Text>
            )}
            <div className="flex flex-wrap items-center justify-center gap-3">
                {children}
            </div>
        </div>
    );
};

ProjectFrameFailure.displayName = "ProjectFrameFailure";

export { ProjectFrameFailure };
export type { ProjectFrameFailureProps };
