import {
    BACKWARD_LANDING_SPLIT,
    BURROW_POINT,
    EMERGE_POINT,
    FINISH_RUN,
    FORWARD_LANDING_SPLIT,
    HOLD_LENGTH,
    LANDING_OVERSHOOT,
    LEAP_DISTANCE,
    PANEL_APPROACH,
    PANEL_DEPART,
    RABBIT_CENTER,
    RUN_SPEED,
    SCROLL_PER_CAMERA,
    TRAVEL_LENGTH
} from "../constants.ts";

import type { JumpState } from "../types.ts";


const cameraTravelEnd = (stopCount: number): number => {
    return (stopCount + 1) * TRAVEL_LENGTH + stopCount * HOLD_LENGTH + FINISH_RUN;
};

const pinnedScrollDistance = (stopCount: number): number => {
    return Math.round(cameraTravelEnd(stopCount) * SCROLL_PER_CAMERA);
};

const stopHoldStart = (stopIndex: number): number => {
    return TRAVEL_LENGTH + stopIndex * (TRAVEL_LENGTH + HOLD_LENGTH);
};

const stopHoldEnd = (stopIndex: number): number => {
    return stopHoldStart(stopIndex) + HOLD_LENGTH;
};

const stopHoldMiddle = (stopIndex: number): number => {
    return stopHoldStart(stopIndex) + HOLD_LENGTH / 2;
};

const cameraDistanceToStop = (cameraPosition: number, stopIndex: number): number => {
    return Math.max(0, stopHoldStart(stopIndex) - cameraPosition, cameraPosition - stopHoldEnd(stopIndex));
};

const isPanelLiveAt = (cameraPosition: number, stopIndex: number): boolean => {
    return cameraPosition >= stopHoldStart(stopIndex) - PANEL_APPROACH / 2
        && cameraPosition <= stopHoldEnd(stopIndex) + PANEL_DEPART / 2;
};

const checkpointTrackPosition = (stopIndex: number, stopCount: number): number => {
    return stopHoldStart(stopIndex) / cameraTravelEnd(stopCount);
};

const jumpStart = (jumpIndex: number): number => {
    return jumpIndex === 0 ? 0 : stopHoldEnd(jumpIndex - 1);
};

const jumpEnd = (jumpIndex: number): number => {
    return jumpStart(jumpIndex) + TRAVEL_LENGTH;
};

const jumpIndexAt = (cameraPosition: number, stopCount: number): number => {
    return Math.min(stopCount, Math.max(0, Math.floor(cameraPosition / (TRAVEL_LENGTH + HOLD_LENGTH))));
};

const jumpAt = (cameraPosition: number, stopCount: number): JumpState | null => {
    const jumpIndex = jumpIndexAt(cameraPosition, stopCount);
    const jumpOffset = cameraPosition - jumpStart(jumpIndex);
    if (jumpOffset <= 0 || jumpOffset >= TRAVEL_LENGTH) {
        return null;
    }

    return { index: jumpIndex, progress: jumpOffset / TRAVEL_LENGTH };
};

const nearestLanding = (cameraPosition: number, stopCount: number, scrollDirection: number): number => {
    const activeJump = jumpAt(cameraPosition, stopCount);
    if (!activeJump) {
        return cameraPosition;
    }

    const landingSplit = scrollDirection < 0 ? BACKWARD_LANDING_SPLIT : FORWARD_LANDING_SPLIT;
    const landingPosition = activeJump.progress < landingSplit
        ? jumpStart(activeJump.index) - LANDING_OVERSHOOT
        : jumpEnd(activeJump.index) + LANDING_OVERSHOOT;

    return Math.min(cameraTravelEnd(stopCount), Math.max(0, landingPosition));
};

const RUN_LEG = BURROW_POINT * TRAVEL_LENGTH;
const LEAP_START = EMERGE_POINT * TRAVEL_LENGTH;

const runUnitsBefore = (jumpIndex: number): number => {
    return jumpIndex * (RUN_LEG + HOLD_LENGTH);
};

const runDistanceAt = (cameraPosition: number, stopCount: number): number => {
    const jumpIndex = jumpIndexAt(cameraPosition, stopCount);
    const jumpOffset = Math.max(0, cameraPosition - jumpStart(jumpIndex));
    const legUnits = Math.min(jumpOffset, RUN_LEG);
    const holdUnits = Math.min(HOLD_LENGTH, Math.max(0, jumpOffset - TRAVEL_LENGTH));
    const leapProgress = Math.min(1, Math.max(0, (jumpOffset - LEAP_START) / (TRAVEL_LENGTH - LEAP_START)));

    return RUN_SPEED * (runUnitsBefore(jumpIndex) + legUnits + holdUnits) + LEAP_DISTANCE * (jumpIndex + leapProgress);
};

const finishRunDistance = (stopCount: number): number => {
    return runDistanceAt(cameraTravelEnd(stopCount), stopCount);
};

const rabbitHoleAt = (floorLevel: number): number => {
    return RUN_SPEED * (runUnitsBefore(floorLevel) + RUN_LEG) + LEAP_DISTANCE * floorLevel + RABBIT_CENTER;
};

export {
    cameraDistanceToStop,
    cameraTravelEnd,
    checkpointTrackPosition,
    finishRunDistance,
    isPanelLiveAt,
    jumpAt,
    jumpEnd,
    jumpStart,
    nearestLanding,
    pinnedScrollDistance,
    rabbitHoleAt,
    runDistanceAt,
    stopHoldEnd,
    stopHoldMiddle,
    stopHoldStart,
};
