import { useCallback, useEffect } from "react";

import { clamp } from "@shared/lib/utilities";

import { HEADER_OFFSET, MIN_STAGE_FIT, STAGE_HEIGHT } from "../constants.ts";

import type { RefObject } from "react";


interface StageFitElements {
    stageElement: HTMLElement;
    frameElement: HTMLElement;
    columnElement: HTMLElement | null;
}

const useStageFit = (stageRef: RefObject<HTMLElement | null>): void => {
    const viewportFitScale = useCallback((): number => {
        return clamp((window.innerHeight - HEADER_OFFSET) / STAGE_HEIGHT, MIN_STAGE_FIT, 1);
    }, []);

    const findFitElements = useCallback((): StageFitElements | null => {
        const stageElement = stageRef.current;
        const frameElement = stageElement?.querySelector<HTMLElement>('[data-journey="frame"]');
        if (!stageElement || !frameElement) {
            return null;
        }

        const columnElement = stageElement.closest("section")?.querySelector<HTMLElement>('[data-journey="column"]') ?? null;

        return { stageElement, frameElement, columnElement };
    }, [stageRef]);

    const applyStageFit = useCallback(({ stageElement, frameElement, columnElement }: StageFitElements) => {
        const stageBounds = stageElement.getBoundingClientRect();
        const columnBounds = columnElement?.getBoundingClientRect() ?? stageBounds;

        frameElement.style.setProperty("--journey-fit", String(viewportFitScale()));
        frameElement.style.setProperty("--journey-inset", String(Math.max(0, columnBounds.left - stageBounds.left)));
        frameElement.style.setProperty("--journey-inset-end", String(Math.max(0, stageBounds.right - columnBounds.right)));
    }, [viewportFitScale]);

    useEffect(() => {
        const fitElements = findFitElements();
        if (!fitElements) {
            return undefined;
        }

        const refitStage = () => {
            applyStageFit(fitElements);
        };
        const resizeObserver = new ResizeObserver(refitStage);

        refitStage();
        resizeObserver.observe(fitElements.stageElement);
        if (fitElements.columnElement) {
            resizeObserver.observe(fitElements.columnElement);
        }
        window.addEventListener("resize", refitStage);

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener("resize", refitStage);
        };
    }, [findFitElements, applyStageFit]);
};

export { useStageFit };
