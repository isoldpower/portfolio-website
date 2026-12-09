import { useCallback, useMemo } from "react";

import {
    APEX_POINT,
    EMERGE_POINT,
    FALL_FRAME,
    HOP_CYCLE,
    HOP_FRAME,
    LEAP_APEX_POINT,
    RISE_FRAME,
    RUN_FRAME_COUNT,
    RUN_FRAME_LENGTH,
    TAKEOFF_POINT
} from "../constants.ts";

import type { JumpState, RabbitPose } from "../types.ts";


interface UseRabbitPoseReturn {
    rabbitPoseOf: (activeJump: JumpState | null, scrollDirection: number) => RabbitPose;
    stripFrameOf: (rabbitPose: RabbitPose, stride: number) => number;
    isHopFrameOf: (rabbitPose: RabbitPose, stripFrame: number) => boolean;
    isAirborne: (rabbitPose: RabbitPose) => boolean;
}

const useRabbitPose = (): UseRabbitPoseReturn => {
    const isAirborne = useCallback((rabbitPose: RabbitPose): boolean => {
        return rabbitPose === "rise" || rabbitPose === "fall";
    }, []);

    const rabbitPoseOf = useCallback((activeJump: JumpState | null, scrollDirection: number): RabbitPose => {
        if (!activeJump || activeJump.progress < TAKEOFF_POINT) {
            return "run";
        }

        const isLeapRise = activeJump.progress >= EMERGE_POINT && activeJump.progress < LEAP_APEX_POINT;
        const isUpwardSegment = activeJump.progress < APEX_POINT || isLeapRise;
        const isRising = isUpwardSegment === (scrollDirection >= 0);
        return isRising ? "rise" : "fall";
    }, []);

    const stripFrameOf = useCallback((rabbitPose: RabbitPose, stride: number): number => {
        if (rabbitPose === "rise") {
            return RISE_FRAME;
        }
        if (rabbitPose === "fall") {
            return FALL_FRAME;
        }

        return Math.floor(stride / RUN_FRAME_LENGTH) % RUN_FRAME_COUNT;
    }, []);

    const isHopFrameOf = useCallback((rabbitPose: RabbitPose, stripFrame: number): boolean => {
        return rabbitPose === "run" ? stripFrame % HOP_CYCLE === HOP_FRAME : isAirborne(rabbitPose);
    }, [isAirborne]);

    return useMemo(() => {
        return { rabbitPoseOf, stripFrameOf, isHopFrameOf, isAirborne };
    }, [rabbitPoseOf, stripFrameOf, isHopFrameOf, isAirborne]);
};

export { useRabbitPose };
export type { UseRabbitPoseReturn };
