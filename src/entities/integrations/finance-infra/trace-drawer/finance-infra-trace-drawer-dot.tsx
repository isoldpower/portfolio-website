import { resolveTraceStatusDotClass } from "@entities/integrations/visual-map";
import { cn } from "@shared/lib/utilities";
import { useFinanceInfraCanvas } from "../context/use-finance-infra-canvas.ts";

import type { FC } from "react";


const FinanceInfraTraceDrawerDot: FC = () => {
    const { flow } = useFinanceInfraCanvas();

    return (
        <span
            className={cn(
                "size-2 shrink-0",
                resolveTraceStatusDotClass(flow.status)
            )}
        />
    );
};

FinanceInfraTraceDrawerDot.displayName = "FinanceInfraTraceDrawerDot";

export { FinanceInfraTraceDrawerDot };
