import { FinanceInfraCanvasNotice } from "@entities/integrations/finance-infra";

import type { FC } from "react";


const TraceMapLoading: FC = () => {
    return (
        <FinanceInfraCanvasNotice tone="pending">
            <FinanceInfraCanvasNotice.Headline>
                Mapping the infrastructure…
            </FinanceInfraCanvasNotice.Headline>
            <FinanceInfraCanvasNotice.Runner />
        </FinanceInfraCanvasNotice>
    );
};


export { TraceMapLoading };
