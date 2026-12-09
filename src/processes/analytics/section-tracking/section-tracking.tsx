import { useAnalytics } from "@features/analytics/posthog-client";
import { useSectionViews } from "@features/analytics/section-views";


interface SectionTrackingProps {
    sectionIds: readonly string[];
}

function SectionTracking({ sectionIds }: SectionTrackingProps) {
    const { posthogClient, capture } = useAnalytics();

    useSectionViews({
        sectionIds,
        isEnabled: posthogClient !== null,
        onView: (section, index) => {
            capture("section_viewed", {
                section,
                section_index: index,
                section_total: sectionIds.length,
            });
        },
    });

    return null;
}

export { SectionTracking };
export type { SectionTrackingProps };
