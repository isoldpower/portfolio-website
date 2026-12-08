import { useEffect, useEffectEvent } from "react";


const VIEW_SHARE = 0.5;
const VIEW_THRESHOLDS = Array.from({ length: 21 }, (_, step) => {
    return step / 20;
});

interface UseSectionViewsParams {
    sectionIds: readonly string[];
    isEnabled: boolean;
    onView: (sectionId: string, index: number) => void;
}

const useSectionViews = ({ sectionIds, isEnabled, onView }: UseSectionViewsParams): void => {
    const reportView = useEffectEvent(onView);

    useEffect(() => {
        if (!isEnabled) {
            return;
        }

        const isViewed = (entry: IntersectionObserverEntry) => {
            const viewportHeight = entry.rootBounds?.height ?? window.innerHeight;
            return entry.isIntersecting && (
                entry.intersectionRatio >= VIEW_SHARE ||
                entry.intersectionRect.height >= viewportHeight * VIEW_SHARE
            );
        };

        const observer = new IntersectionObserver((entries) => {
            entries
                .filter(isViewed)
                .forEach((entry) => {
                    observer.unobserve(entry.target);
                    reportView(entry.target.id, sectionIds.indexOf(entry.target.id));
                });
        }, { threshold: VIEW_THRESHOLDS });

        sectionIds
            .map((sectionId) => {
                return document.getElementById(sectionId);
            })
            .filter((section): section is HTMLElement => {
                return section !== null;
            })
            .forEach((section) => {
                observer.observe(section);
            });

        return () => {
            observer.disconnect();
        };
    }, [sectionIds, isEnabled]);
};

export { useSectionViews };
export type { UseSectionViewsParams };
