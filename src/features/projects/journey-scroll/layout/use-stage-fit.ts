import { useCallback, useEffect } from "react";

import { HEADER_OFFSET, MIN_STAGE_FIT, STAGE_HEIGHT } from "../constants.ts";

import type { RefObject } from "react";


const useStageFit = (stageRef: RefObject<HTMLElement | null>): void => {
    const viewportFitScale = useCallback((): number => {
        return Math.min(
            1,
            Math.max(MIN_STAGE_FIT, (window.innerHeight - HEADER_OFFSET) / STAGE_HEIGHT)
        );
    }, []);

    useEffect(() => {
        const stageElement = stageRef.current;
        const frameElement = stageElement?.querySelector<HTMLElement>('[data-journey="frame"]');
        const columnElement = stageElement?.closest("section")?.querySelector<HTMLElement>('[data-journey="column"]');
        if (!stageElement || !frameElement) {
            return undefined;
        }

        const applyStageFit = () => {
            const stageBounds = stageElement.getBoundingClientRect();
            const columnBounds = columnElement?.getBoundingClientRect() ?? stageBounds;

            frameElement.style.setProperty("--journey-fit", String(viewportFitScale()));
            frameElement.style.setProperty("--journey-inset", String(Math.max(0, columnBounds.left - stageBounds.left)));
            frameElement.style.setProperty("--journey-inset-end", String(Math.max(0, stageBounds.right - columnBounds.right)));
        };
        const resizeObserver = new ResizeObserver(applyStageFit);

        applyStageFit();
        resizeObserver.observe(stageElement);
        if (columnElement) {
            resizeObserver.observe(columnElement);
        }
        window.addEventListener("resize", applyStageFit);

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener("resize", applyStageFit);
        };
    }, [stageRef, viewportFitScale]);
};

export { useStageFit };
