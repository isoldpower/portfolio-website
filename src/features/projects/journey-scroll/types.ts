import type { JourneyStop } from "@entities/projects/model";
import type { MeadowSpriteName } from "@entities/projects/visual-map";
import type { RefObject } from "react";


type JourneyPhase = "start" | "travel" | "stop" | "finish";

interface JourneyState {
    phase: JourneyPhase;
    activeStopIndex: number | null;
    reachedStopCount: number;
    livePanelIndex: number | null;
}

type JourneySelector = (selector: string) => Element[];

interface JumpState {
    index: number;
    progress: number;
}

type RabbitPose = "idle" | "run" | "rise" | "fall" | "carrot";

interface FloorLayout {
    holeCenters: readonly number[];
    entryLandmarkX: number | null;
    exitLandmarkX: number | null;
}

interface JourneyStageElements {
    stageElement: HTMLElement;
    frameElement: HTMLElement;
    selectElements: JourneySelector;
}

interface JourneyTimelineContext {
    timeline: gsap.core.Timeline;
    frameElement: HTMLElement;
    selectElements: JourneySelector;
    stopCount: number;
    travelEnd: number;
}

interface JumpVariableTween {
    variable: string;
    from: number;
    to: number;
    span: readonly [number, number];
    ease: string;
    isFirst: boolean;
}

type JourneyTweenBuilder = (context: JourneyTimelineContext) => void;

interface JourneyScrollFrame {
    frameElement: HTMLElement;
    selectElements: JourneySelector;
    scrollProgress: number;
    scrollDirection: number;
}

interface MeadowItem {
    key: string;
    spriteName: MeadowSpriteName;
    worldX: number;
}

type MeadowLandmark = MeadowItem;

type MeadowDecoration = readonly [MeadowSpriteName, number];

interface JourneyContextValue {
    journeyStops: readonly JourneyStop[];
    stageRef: RefObject<HTMLDivElement | null>;
    journeyState: JourneyState;
    skipTargetHref: string;
    jumpToStop: (stopIndex: number) => void;
}

export type {
    FloorLayout,
    JourneyContextValue,
    JourneyPhase,
    JourneyScrollFrame,
    JourneySelector,
    JourneyStageElements,
    JourneyState,
    JourneyTimelineContext,
    JourneyTweenBuilder,
    JumpState,
    JumpVariableTween,
    MeadowDecoration,
    MeadowItem,
    MeadowLandmark,
    RabbitPose,
};
