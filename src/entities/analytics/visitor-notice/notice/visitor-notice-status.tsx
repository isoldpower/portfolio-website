import { Text } from "@shared/ui-toolkit/typography";

import type { FC, ReactNode } from "react";


interface VisitorNoticeStatusProps {
    children: ReactNode;
}

const VisitorNoticeStatus: FC<VisitorNoticeStatusProps> = ({ children }) => {
    return (
        <Text as="p" family="mono" size="xs" tone="highlight" className="m-0" aria-live="polite">
            {children}
        </Text>
    );
};

VisitorNoticeStatus.displayName = "VisitorNoticeStatus";

export { VisitorNoticeStatus };
export type { VisitorNoticeStatusProps };
