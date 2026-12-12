import { useCallback, useMemo } from "react";

import { useLoadFailureTracking } from "@features/analytics/load-failures";
import { useAnalytics } from "@features/analytics/posthog-client";
import { ProjectLiveBar } from "@entities/projects/project-live-bar";
import { JourneyButtonHover } from "@features/projects/journey-animations";
import { FocusOutline } from "@features/site-artwork/focus-outline";
import { DEMO_SESSION_FRAME_PARAM } from "@features/integrations/web-demo-context";
import { WebProjectFrame } from "@widgets/projects/web-project-frame";
import { AnimationComposer } from "@shared/lib/components";

import type { LoadTimeout } from "@features/integrations/frame-loading";
import type { FC } from "react";
import type { WebProject } from "@entities/projects/model";


const INTEGRATED_PROPS = {
    [DEMO_SESSION_FRAME_PARAM]: true,
};

interface ShowcaseWebProjectProps {
    project: WebProject;
}

const ShowcaseWebProject: FC<ShowcaseWebProjectProps> = ({
    project
}) => {
    const { capture } = useAnalytics();
    const { trackDemoTimeout } = useLoadFailureTracking({ capture });
    const handleTimeout = useCallback((timeout: LoadTimeout) => {
        trackDemoTimeout({ ...timeout, project: project.slug, demoKind: "web" });
    }, [trackDemoTimeout, project.slug]);
    const liveAddress = useMemo(() => {
        try {
            return new URL(project.deployUrl).host;
        } catch {
            return project.deployUrl;
        }
    }, [project.deployUrl]);

    return (
        <>
            <ProjectLiveBar>
                <ProjectLiveBar.Address label="_t(project.live_label)">
                    {liveAddress}
                </ProjectLiveBar.Address>
                <AnimationComposer>
                    <FocusOutline/>
                    <JourneyButtonHover/>
                    <ProjectLiveBar.Action href={project.deployUrl}>
                        _t(project.live_cta)
                    </ProjectLiveBar.Action>
                </AnimationComposer>
            </ProjectLiveBar>
            <WebProjectFrame
                projectSource={project.deployUrl}
                description={project.summary ?? 'Anonymous project frame'}
                integratedProps={INTEGRATED_PROPS}
                onTimeout={handleTimeout}
            />
        </>
    );
}

export { ShowcaseWebProject };
