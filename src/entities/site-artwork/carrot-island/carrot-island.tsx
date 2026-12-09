import { cn } from "@shared/lib/utilities";

import { CarrotIslandCaption } from "./island/carrot-island-caption.tsx";
import { CarrotIslandPull } from "./island/carrot-island-pull.tsx";
import { CarrotIslandRabbit } from "./island/carrot-island-rabbit.tsx";
import { CarrotIslandStage } from "./island/carrot-island-stage.tsx";

import type { CarrotIslandCaptionProps } from "./island/carrot-island-caption.tsx";
import type { CarrotIslandPullProps } from "./island/carrot-island-pull.tsx";
import type { CarrotIslandRabbitProps } from "./island/carrot-island-rabbit.tsx";
import type { CarrotIslandStageProps } from "./island/carrot-island-stage.tsx";
import type { FC, HTMLAttributes, Ref } from "react";


type CarrotIslandProps = HTMLAttributes<HTMLElement> & {
    ref?: Ref<HTMLElement>;
};

type CarrotIslandObject = FC<CarrotIslandProps> & {
    Stage: FC<CarrotIslandStageProps>;
    Rabbit: FC<CarrotIslandRabbitProps>;
    Pull: FC<CarrotIslandPullProps>;
    Caption: FC<CarrotIslandCaptionProps>;
};

const CarrotIsland: CarrotIslandObject = ({ className, ...props }) => {
    return (
        <figure className={cn("m-0 flex flex-col items-center gap-1", className)} {...props} />
    );
};

CarrotIsland.Stage = CarrotIslandStage;
CarrotIsland.Rabbit = CarrotIslandRabbit;
CarrotIsland.Pull = CarrotIslandPull;
CarrotIsland.Caption = CarrotIslandCaption;
CarrotIsland.displayName = "CarrotIsland";

export { CarrotIsland };
export type { CarrotIslandProps };
