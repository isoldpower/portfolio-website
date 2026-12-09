import { FinanceInfraCanvasNotice } from "@entities/integrations/finance-infra";

import type { FC } from "react";


const TraceDesktopNotice: FC = () => {
    return (
        <FinanceInfraCanvasNotice tone="idle">
            <FinanceInfraCanvasNotice.Headline>
                Live request tracing is available on desktop
            </FinanceInfraCanvasNotice.Headline>
            <FinanceInfraCanvasNotice.Note>
                Open this page on a wider screen to watch every request travel through the backend.
            </FinanceInfraCanvasNotice.Note>
        </FinanceInfraCanvasNotice>
    );
};


export { TraceDesktopNotice };
