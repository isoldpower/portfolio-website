import { cn } from "@shared/lib/utilities";

import type { FC, HTMLAttributes } from "react";


type IntroNameLineAnchorProps = HTMLAttributes<HTMLSpanElement>;

const IntroNameLineAnchor: FC<IntroNameLineAnchorProps> = ({ className, ...props }) => {
    return (
        <span className={cn("relative inline-flex", className)} {...props} />
    );
};

IntroNameLineAnchor.displayName = "IntroNameLineAnchor";

export { IntroNameLineAnchor };
export type { IntroNameLineAnchorProps };
