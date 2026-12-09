import { Text } from "@shared/ui-toolkit/typography";

import type { FC, ReactNode } from "react";


interface FinanceInfraNoticeNoteProps {
    children: ReactNode;
}

const FinanceInfraNoticeNote: FC<FinanceInfraNoticeNoteProps> = ({ children }) => (
    <Text tone="muted">
        {children}
    </Text>
);

FinanceInfraNoticeNote.displayName = "FinanceInfraNoticeNote";

export { FinanceInfraNoticeNote };
export type { FinanceInfraNoticeNoteProps };
