import { FinanceInfraCanvasNotice } from "@entities/integrations/finance-infra";

import type { FC } from "react";


interface TraceMapErrorProps {
    message: string;
}

const TraceMapError: FC<TraceMapErrorProps> = ({ message }) => {
    return (
        <FinanceInfraCanvasNotice tone="error">
            <FinanceInfraCanvasNotice.Headline>
                Couldn't load the infrastructure map
            </FinanceInfraCanvasNotice.Headline>
            <FinanceInfraCanvasNotice.Note>
                {message}
            </FinanceInfraCanvasNotice.Note>
        </FinanceInfraCanvasNotice>
    );
};


export { TraceMapError };
export type { TraceMapErrorProps };
