import { useAnalytics } from "@features/analytics/posthog-client";
import { useReferralAttribution } from "@features/analytics/referral-attribution";
import { VisitorChoice } from "@widgets/analytics/visitor-choice";


function VisitorTracking() {
    const { client } = useAnalytics();
    useReferralAttribution({ client });

    return (
        <VisitorChoice />
    );
}

export { VisitorTracking };
