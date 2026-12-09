import { useTranslation } from "react-i18next";

import { VisitorChoice as VisitorChoiceBody } from "@entities/analytics/visitor-choice";
import { AttentionGlow } from "@features/analytics/attention-glow";
import { AttentionPing } from "@features/analytics/attention-ping";
import { useAnalytics } from "@features/analytics/posthog-client";
import { CursorBlink } from "@features/site-artwork/cursor-blink";
import { IntroReveal } from "@features/site-artwork/intro-loader";
import { AnimationComposer } from "@shared/lib/components";


function VisitorChoice() {
    const { t } = useTranslation();
    const { posthogClient, isConsentRequired, hasPrivacySignal, consentStatus, accept, decline } = useAnalytics();

    if (!posthogClient || !isConsentRequired || hasPrivacySignal || consentStatus !== "pending") {
        return null;
    }

    return (
        <AnimationComposer>
            <IntroReveal order={3} />
            <AttentionPing />
            <VisitorChoiceBody aria-label={t("consent.label")}>
                <VisitorChoiceBody.Message>
                    {t("consent.message")}
                    <AnimationComposer>
                        <CursorBlink />
                        <VisitorChoiceBody.Cursor />
                    </AnimationComposer>
                </VisitorChoiceBody.Message>
                <VisitorChoiceBody.Actions>
                    <AnimationComposer>
                        <AttentionGlow />
                        <VisitorChoiceBody.Action isPrimary onClick={accept}>
                            {t("consent.accept")}
                        </VisitorChoiceBody.Action>
                    </AnimationComposer>
                    <VisitorChoiceBody.Action onClick={decline}>
                        {t("consent.decline")}
                    </VisitorChoiceBody.Action>
                </VisitorChoiceBody.Actions>
            </VisitorChoiceBody>
        </AnimationComposer>
    );
}

export { VisitorChoice };
