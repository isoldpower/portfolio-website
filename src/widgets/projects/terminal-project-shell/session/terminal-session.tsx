import { useId } from "react";
import { useTranslation } from "react-i18next";

import { ProjectFrame } from "@entities/integrations/project-frame";
import { LabeledLockIcon, LabeledUnlockIcon } from "@entities/projects/icons";
import { JourneyButton } from "@entities/projects/journey-button";
import { LoaderFade, useLoadFailure, useLoadingProgress } from "@features/integrations/frame-loading";
import { JourneyButtonHover } from "@features/projects/journey-animations";
import { useTerminalStartup } from "@features/projects/terminal-startup";
import { LockScreen, useProjectRelease, useProjectSources } from "@features/projects/wasm-fetching";
import { FocusOutline } from "@features/site-artwork/focus-outline";
import { AnimationComposer, MobileOnly } from "@shared/lib/components";
import { cn } from "@shared/lib/utilities";
import { StyledTerminal, useTerminalAdapter } from "@shared/ui-toolkit/terminal";

import type { TerminalProject } from "@entities/projects/model";
import type { LoadTimeout } from "@features/integrations/frame-loading";
import type { FC } from "react";


interface TerminalSessionProps {
    project: TerminalProject;
    attempt: number;
    onRetry: () => void;
    onTimeout?: (timeout: LoadTimeout) => void;
}

const TerminalSession: FC<TerminalSessionProps> = ({
    project,
    attempt,
    onRetry,
    onTimeout
}) => {
    const { t } = useTranslation();
    const shellId = useId();
    const projectSources = useProjectSources(project);
    const release = useProjectRelease(project);
    const adapterBindings = useTerminalAdapter("ftxui", projectSources);
    const terminalStartup = useTerminalStartup(adapterBindings);
    const terminalLoading = useLoadingProgress({
        key: projectSources.wasmSource,
        isLoaded: terminalStartup.hasStarted,
    });
    const isFailed = useLoadFailure({
        key: projectSources.wasmSource,
        isLoaded: terminalStartup.hasStarted,
        attempt,
        retry: onRetry,
        onTimeout,
    });

    return (
        <div
            id={shellId}
            className={cn(
                "relative flex h-[calc(100dvh-var(--spacing-header)-var(--spacing-footer)-15rem)]",
                "min-h-112 flex-col gap-2"
            )}
        >
            <MobileOnly>
                <LockScreen
                    focusTargetId={shellId}
                    className="sticky top-0 z-10 border border-accent bg-background p-2 text-accent"
                >
                    {(locked) => locked
                        ? <LabeledLockIcon>{t("project.terminal_unlock")}</LabeledLockIcon>
                        : <LabeledUnlockIcon>{t("project.terminal_lock")}</LabeledUnlockIcon>
                    }
                </LockScreen>
            </MobileOnly>
            <StyledTerminal
                autoResize
                autoFocus
                aria-label={t("project.terminal_aria", { title: project.title })}
                terminalRuntime="ftxui"
                className="min-h-0 h-full flex-1"
                {...terminalStartup.bindings}
            />
            {isFailed ? (
                <ProjectFrame.Failure
                    title={t("project.frame.terminal_failed")}
                    note={t("project.frame.terminal_failed_note")}
                >
                    <AnimationComposer>
                        <FocusOutline />
                        <JourneyButtonHover />
                        <JourneyButton as="button" type="button" onClick={onRetry} className="text-sm">
                            _t(project.frame.retry)
                        </JourneyButton>
                    </AnimationComposer>
                    <AnimationComposer>
                        <FocusOutline />
                        <JourneyButtonHover />
                        <JourneyButton
                            as="a"
                            href={release.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm"
                        >
                            _t(project.terminal_cta)
                        </JourneyButton>
                    </AnimationComposer>
                </ProjectFrame.Failure>
            ) : !terminalLoading.isSettled && (
                <AnimationComposer>
                    <LoaderFade />
                    <ProjectFrame.Loader progress={terminalLoading.progress} isHidden={terminalLoading.isHidden}>
                        <ProjectFrame.LoaderBar progress={terminalLoading.progress} />
                        <ProjectFrame.LoaderStage values={{ host: project.wasmArtifact }}>
                            {`_t(project.frame.${terminalLoading.stage})`}
                        </ProjectFrame.LoaderStage>
                    </ProjectFrame.Loader>
                </AnimationComposer>
            )}
        </div>
    );
};

TerminalSession.displayName = "TerminalSession";

export { TerminalSession };
export type { TerminalSessionProps };
