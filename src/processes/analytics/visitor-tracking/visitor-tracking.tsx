import { useAnalytics } from "@features/analytics/posthog-client";
import { useReferralAttribution } from "@features/analytics/referral-attribution";
import { VisitorChoice } from "@widgets/analytics/visitor-choice";


function VisitorTracking() {
    const { posthogClient } = useAnalytics();
    useReferralAttribution({ posthogClient });

    return (
        <VisitorChoice />
    );
}

export { VisitorTracking };
