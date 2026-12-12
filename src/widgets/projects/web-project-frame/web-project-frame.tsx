import { useTranslation } from "react-i18next";

import { ProjectFrame } from "@entities/integrations/project-frame";
import { JourneyButton } from "@entities/projects/journey-button";
import { LoaderFade, useFrameLoading } from "@features/integrations/frame-loading";
import { useIntegratedUrl } from "@features/integrations/integrated-frame";
import { JourneyButtonHover } from "@features/projects/journey-animations";
import { FocusOutline } from "@features/site-artwork/focus-outline";
import { AnimationComposer } from "@shared/lib/components";

import type { LoadTimeout } from "@features/integrations/frame-loading";
import type { FC } from "react";


interface WebProjectFrameProps {
    projectSource: string;
    integratedProps?: object;
    description: string;
    onTimeout?: (timeout: LoadTimeout) => void;
}

const WebProjectFrame: FC<WebProjectFrameProps> = ({
    description,
    projectSource,
    integratedProps,
    onTimeout,
}) => {
    const { t } = useTranslation();
    const sourceUrl = useIntegratedUrl({
        url: projectSource,
        params: integratedProps ?? {}
    });
    const frameLoading = useFrameLoading({ src: sourceUrl, address: projectSource, onTimeout });

    return (
        <ProjectFrame.Stage ref={frameLoading.stageRef}>
            <ProjectFrame
                key={frameLoading.attempt}
                src={frameLoading.frameSrc}
                title={description}
                onLoad={frameLoading.handleLoad}
            />
            {frameLoading.isFailed ? (
                <ProjectFrame.Failure
                    title={t("project.frame.failed")}
                    note={t("project.frame.failed_note", { host: frameLoading.host })}
                >
                    <AnimationComposer>
                        <FocusOutline />
                        <JourneyButtonHover />
                        <JourneyButton as="button" type="button" onClick={frameLoading.retry} className="text-sm">
                            _t(project.frame.retry)
                        </JourneyButton>
                    </AnimationComposer>
                    <AnimationComposer>
                        <FocusOutline />
                        <JourneyButtonHover />
                        <JourneyButton
                            as="a"
                            href={projectSource}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm"
                        >
                            _t(project.frame.open)
                        </JourneyButton>
                    </AnimationComposer>
                </ProjectFrame.Failure>
            ) : !frameLoading.isSettled && (
                <AnimationComposer>
                    <LoaderFade />
                    <ProjectFrame.Loader progress={frameLoading.progress} isHidden={frameLoading.isHidden}>
                        <ProjectFrame.LoaderBar progress={frameLoading.progress} />
                        <ProjectFrame.LoaderStage values={{ host: frameLoading.host }}>
                            {`_t(project.frame.${frameLoading.stage})`}
                        </ProjectFrame.LoaderStage>
                    </ProjectFrame.Loader>
                </AnimationComposer>
            )}
        </ProjectFrame.Stage>
    );
}

export { WebProjectFrame };
