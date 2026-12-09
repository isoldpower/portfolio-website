import { useState } from "react";

import { useMediaQuery } from "@shared/lib/hooks";
import { TraceDesktopNotice } from "@widgets/integrations/finance-infra-visualization";

import { TRACE_PANEL_QUERY } from "./constants.ts";
import { FinanceTracePanel } from "./finance-trace-panel.tsx";

import type { FC, PropsWithChildren } from "react";


const FinanceInfraVisualization: FC<PropsWithChildren> = ({
    children,
}) => {
    const isTracePanelFitting = useMediaQuery(TRACE_PANEL_QUERY);
    const [drawerSlot, setDrawerSlot] = useState<HTMLDivElement | null>(null);

    return (
        <div>
            <div className="mb-4">
                {isTracePanelFitting ? <FinanceTracePanel drawerSlot={drawerSlot} /> : <TraceDesktopNotice />}
            </div>
            {children}
            <div ref={setDrawerSlot} className="contents" />
        </div>
    );
};


export { FinanceInfraVisualization };
