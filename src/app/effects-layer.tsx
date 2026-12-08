import { useIntroSnapshot } from "@features/site-artwork/intro-loader";
import { cn } from "@shared/lib/utilities";

import type { PropsWithChildren } from "react";


function EffectsLayer({ children }: Readonly<PropsWithChildren<object>>) {
    const { phase } = useIntroSnapshot();

    return (
        <div
            className={cn(
                "pointer-events-none fixed inset-0",
                phase === "done" ? "layer-effects" : "layer-intro-effects"
            )}
        >
            {children}
        </div>
    );
}

export { EffectsLayer };
