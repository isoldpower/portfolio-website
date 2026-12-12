import { useRouterState } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { JourneyButton } from "@entities/projects/journey-button";
import { FallbackScreen } from "@entities/site-artwork/fallback-screen";
import { JourneyButtonHover } from "@features/projects/journey-animations";
import { FocusOutline } from "@features/site-artwork/focus-outline";
import { NavigateToHome } from "@features/site-artwork/section-navigation";
import { AnimationComposer } from "@shared/lib/components";


function NotFoundScreen() {
    const { t } = useTranslation();
    const pathname = useRouterState({
        select: (state) => state.location.pathname
    });

    return (
        <FallbackScreen>
            <FallbackScreen.Prompt>{`cd ${pathname}`}</FallbackScreen.Prompt>
            <FallbackScreen.Output>{t("not_found.output", { path: pathname })}</FallbackScreen.Output>
            <FallbackScreen.Message>{t("not_found.title")}</FallbackScreen.Message>
            <FallbackScreen.Actions>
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

export { NotFoundScreen };
