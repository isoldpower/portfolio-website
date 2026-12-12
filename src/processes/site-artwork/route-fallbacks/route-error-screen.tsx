import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { JourneyButton } from "@entities/projects/journey-button";
import { FallbackScreen } from "@entities/site-artwork/fallback-screen";
import { useLoadFailureTracking } from "@features/analytics/load-failures";
import { useAnalytics } from "@features/analytics/posthog-client";
import { JourneyButtonHover } from "@features/projects/journey-animations";
import { FocusOutline } from "@features/site-artwork/focus-outline";
import { NavigateToHome } from "@features/site-artwork/section-navigation";
import { AnimationComposer } from "@shared/lib/components";

import type { ErrorComponentProps } from "@tanstack/react-router";


function RouteErrorScreen({ error }: ErrorComponentProps) {
    const { t } = useTranslation();
    const { capture } = useAnalytics();
    const { trackRenderError } = useLoadFailureTracking({ capture });

    const reloadPage = useCallback(() => {
        window.location.reload();
    }, []);

    useEffect(() => {
        console.error("RouteErrorScreen:", error);
        trackRenderError({ scope: "route", error });
    }, [error, trackRenderError]);

    return (
        <FallbackScreen>
            <FallbackScreen.Prompt>render ./page</FallbackScreen.Prompt>
            <FallbackScreen.Output>{t("route_error.output")}</FallbackScreen.Output>
            <FallbackScreen.Message>{t("route_error.title")}</FallbackScreen.Message>
            <FallbackScreen.Actions>
                <AnimationComposer>
                    <FocusOutline />
                    <JourneyButtonHover />
                    <JourneyButton as="button" type="button" onClick={reloadPage} className="text-sm">
                        {t("route_error.reload")}
                    </JourneyButton>
                </AnimationComposer>
                <AnimationComposer>
                    <FocusOutline />
                    <NavigateToHome label={t("not_found.home")} className="block">
                        <AnimationComposer>
                            <JourneyButtonHover />
                            <JourneyButton className="text-sm">
                                {t("not_found.home")}
                            </JourneyButton>
                        </AnimationComposer>
                    </NavigateToHome>
                </AnimationComposer>
            </FallbackScreen.Actions>
        </FallbackScreen>
    );
}

export { RouteErrorScreen };
