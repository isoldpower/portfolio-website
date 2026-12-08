import { Popover } from "radix-ui";

import { VisitorNoticeContent } from "./notice/visitor-notice-content.tsx";
import { VisitorNoticeStatus } from "./notice/visitor-notice-status.tsx";
import { VisitorNoticeText } from "./notice/visitor-notice-text.tsx";
import { VisitorNoticeTrigger } from "./notice/visitor-notice-trigger.tsx";

import type { VisitorNoticeContentProps } from "./notice/visitor-notice-content.tsx";
import type { VisitorNoticeStatusProps } from "./notice/visitor-notice-status.tsx";
import type { VisitorNoticeTextProps } from "./notice/visitor-notice-text.tsx";
import type { VisitorNoticeTriggerProps } from "./notice/visitor-notice-trigger.tsx";
import type { FC, ReactNode } from "react";


interface VisitorNoticeProps {
    children: ReactNode;
}

type VisitorNoticeObject = FC<VisitorNoticeProps> & {
    Trigger: FC<VisitorNoticeTriggerProps>;
    Content: FC<VisitorNoticeContentProps>;
    Text: FC<VisitorNoticeTextProps>;
    Status: FC<VisitorNoticeStatusProps>;
};

const VisitorNotice: VisitorNoticeObject = ({ children }) => {
    return (
        <Popover.Root>
            {children}
        </Popover.Root>
    );
};

VisitorNotice.Trigger = VisitorNoticeTrigger;
VisitorNotice.Content = VisitorNoticeContent;
VisitorNotice.Text = VisitorNoticeText;
VisitorNotice.Status = VisitorNoticeStatus;
VisitorNotice.displayName = "VisitorNotice";

export { VisitorNotice };
export type { VisitorNoticeProps };
