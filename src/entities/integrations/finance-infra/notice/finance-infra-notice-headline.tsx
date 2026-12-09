import { Text } from "@shared/ui-toolkit/typography";

import type { FC, ReactNode } from "react";


interface FinanceInfraNoticeHeadlineProps {
    children: ReactNode;
}

const FinanceInfraNoticeHeadline: FC<FinanceInfraNoticeHeadlineProps> = ({ children }) => (
    <Text tone="accent">
        {children}
    </Text>
);

FinanceInfraNoticeHeadline.displayName = "FinanceInfraNoticeHeadline";

export { FinanceInfraNoticeHeadline };
export type { FinanceInfraNoticeHeadlineProps };
