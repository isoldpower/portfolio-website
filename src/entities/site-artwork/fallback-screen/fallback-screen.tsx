import { cn } from "@shared/lib/utilities";

import { FallbackScreenActions } from "./screen/fallback-screen-actions.tsx";
import { FallbackScreenMessage } from "./screen/fallback-screen-message.tsx";
import { FallbackScreenOutput } from "./screen/fallback-screen-output.tsx";
import { FallbackScreenPrompt } from "./screen/fallback-screen-prompt.tsx";

import type { FallbackScreenActionsProps } from "./screen/fallback-screen-actions.tsx";
import type { FallbackScreenMessageProps } from "./screen/fallback-screen-message.tsx";
import type { FallbackScreenOutputProps } from "./screen/fallback-screen-output.tsx";
import type { FallbackScreenPromptProps } from "./screen/fallback-screen-prompt.tsx";
import type { FC, HTMLAttributes } from "react";


type FallbackScreenProps = HTMLAttributes<HTMLElement>;

type FallbackScreenObject = FC<FallbackScreenProps> & {
    Prompt: FC<FallbackScreenPromptProps>;
    Output: FC<FallbackScreenOutputProps>;
    Message: FC<FallbackScreenMessageProps>;
    Actions: FC<FallbackScreenActionsProps>;
};

const FallbackScreen: FallbackScreenObject = ({ className, ...props }) => {
    return (
        <section
            className={cn(
                "flex min-w-0 flex-1 flex-col items-start justify-center gap-3 py-16",
                "font-mono text-md text-foreground",
                className
            )}
            {...props}
        />
    );
};

FallbackScreen.Prompt = FallbackScreenPrompt;
FallbackScreen.Output = FallbackScreenOutput;
FallbackScreen.Message = FallbackScreenMessage;
FallbackScreen.Actions = FallbackScreenActions;
FallbackScreen.displayName = "FallbackScreen";

export { FallbackScreen };
export type { FallbackScreenProps };
