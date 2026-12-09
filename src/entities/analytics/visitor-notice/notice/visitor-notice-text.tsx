import { Text } from "@shared/ui-toolkit/typography";

import type { FC, ReactNode } from "react";


interface VisitorNoticeTextProps {
    children: ReactNode;
}

const VisitorNoticeText: FC<VisitorNoticeTextProps> = ({ children }) => {
    return (
        <Text as="p" family="mono" size="xs" tone="strong" className="m-0">
            {children}
        </Text>
    );
};

VisitorNoticeText.displayName = "VisitorNoticeText";

export { VisitorNoticeText };
export type { VisitorNoticeTextProps };
