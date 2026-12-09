import { useTranslation } from "react-i18next";

import { VisitorChoice } from "@entities/analytics/visitor-choice";
import { VisitorNotice as VisitorNoticeBody } from "@entities/analytics/visitor-notice";
import { useAnalytics } from "@features/analytics/posthog-client";


function VisitorNotice() {
    const { t } = useTranslation();
    const { posthogClient, hasPrivacySignal, consentStatus, isCookieless, accept, decline } = useAnalytics();
    const isSignalOnly = hasPrivacySignal && consentStatus !== "granted";

    return (
        <VisitorNoticeBody>
            <VisitorNoticeBody.Trigger>{t("consent.notice_trigger")}</VisitorNoticeBody.Trigger>
            <VisitorNoticeBody.Content label={t("consent.notice_label")}>
                <VisitorNoticeBody.Text>{t("consent.notice_text")}</VisitorNoticeBody.Text>
                {posthogClient && (
                    <VisitorNoticeBody.Status>
                        {isSignalOnly
                            ? t("consent.status_signal")
                            : t(isCookieless ? "consent.status_cookieless" : "consent.status_cookies")}
                    </VisitorNoticeBody.Status>
                )}
                {posthogClient && (
                    <VisitorChoice.Actions>
                        {isCookieless ? (
                            <VisitorChoice.Action isPrimary onClick={accept}>
                                {t("consent.accept")}
                            </VisitorChoice.Action>
                        ) : (
                            <VisitorChoice.Action isPrimary onClick={decline}>
                                {t("consent.opt_out")}
                            </VisitorChoice.Action>
                        )}
                    </VisitorChoice.Actions>
                )}
            </VisitorNoticeBody.Content>
        </VisitorNoticeBody>
    );
}

export { VisitorNotice };
