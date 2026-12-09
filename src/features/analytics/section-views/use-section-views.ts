import { useCallback, useEffect, useEffectEvent } from "react";

import { VIEW_SHARE, VIEW_THRESHOLDS } from "./constants.ts";


interface UseSectionViewsParams {
    sectionIds: readonly string[];
    isEnabled: boolean;
    onView: (sectionId: string, index: number) => void;
}

const useSectionViews = ({ sectionIds, isEnabled, onView }: UseSectionViewsParams): void => {
    const reportView = useEffectEvent(onView);

    const isViewed = useCallback((entry: IntersectionObserverEntry): boolean => {
        const viewportHeight = entry.rootBounds?.height ?? window.innerHeight;

        return entry.isIntersecting && (
            entry.intersectionRatio >= VIEW_SHARE ||
            entry.intersectionRect.height >= viewportHeight * VIEW_SHARE
        );
    }, []);

    const findSections = useCallback((): HTMLElement[] => {
        return sectionIds
            .map((sectionId) => {
                return document.getElementById(sectionId);
            })
            .filter((section): section is HTMLElement => {
                return section !== null;
            });
    }, [sectionIds]);

    const createViewObserver = useCallback((onViewed: (section: Element) => void): IntersectionObserver => {
        const viewObserver = new IntersectionObserver((entries) => {
            entries
                .filter(isViewed)
                .forEach((entry) => {
                    viewObserver.unobserve(entry.target);
                    onViewed(entry.target);
                });
        }, { threshold: VIEW_THRESHOLDS });

        return viewObserver;
    }, [isViewed]);

    useEffect(() => {
        if (!isEnabled) {
            return undefined;
        }

        const viewObserver = createViewObserver((section) => {
            reportView(section.id, sectionIds.indexOf(section.id));
        });

        findSections().forEach((section) => {
            viewObserver.observe(section);
        });

        return () => {
            viewObserver.disconnect();
        };
    }, [sectionIds, isEnabled, createViewObserver, findSections]);
};

export { useSectionViews };
export type { UseSectionViewsParams };
