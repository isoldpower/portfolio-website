import { cn } from "@shared/lib/utilities";
import { Text } from "@shared/ui-toolkit/typography";

import { NOTICE_DOT_CLASSES } from "./notice/constants.ts";
import { FinanceInfraNoticeHeadline } from "./notice/finance-infra-notice-headline.tsx";
import { FinanceInfraNoticeNote } from "./notice/finance-infra-notice-note.tsx";
import { FinanceInfraNoticeRunner } from "./notice/finance-infra-notice-runner.tsx";

import type { FinanceInfraNoticeHeadlineProps } from "./notice/finance-infra-notice-headline.tsx";
import type { FinanceInfraNoticeNoteProps } from "./notice/finance-infra-notice-note.tsx";
import type { FinanceInfraNoticeRunnerProps } from "./notice/finance-infra-notice-runner.tsx";
import type { FinanceInfraNoticeTone } from "./notice/types.ts";
import type { FC, ReactNode } from "react";


interface FinanceInfraCanvasNoticeProps {
    tone: FinanceInfraNoticeTone;
    children: ReactNode;
}

type FinanceInfraCanvasNoticeObject = FC<FinanceInfraCanvasNoticeProps> & {
    Headline: FC<FinanceInfraNoticeHeadlineProps>;
    Note: FC<FinanceInfraNoticeNoteProps>;
    Runner: FC<FinanceInfraNoticeRunnerProps>;
};

const FinanceInfraCanvasNotice: FinanceInfraCanvasNoticeObject = ({ tone, children }) => (
    <Text
        size="xs"
        role={tone === "error" ? "alert" : "status"}
        aria-busy={tone === "pending" || undefined}
        className="flex min-h-11.5 items-center gap-2 border border-accent bg-surface px-3 py-2 font-mono"
    >
        <span className={cn("size-2 shrink-0", NOTICE_DOT_CLASSES[tone])} />
        <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-0.5">
            {children}
        </span>
    </Text>
);

FinanceInfraCanvasNotice.Headline = FinanceInfraNoticeHeadline;
FinanceInfraCanvasNotice.Note = FinanceInfraNoticeNote;
FinanceInfraCanvasNotice.Runner = FinanceInfraNoticeRunner;
FinanceInfraCanvasNotice.displayName = "FinanceInfraCanvasNotice";

export { FinanceInfraCanvasNotice };
export type { FinanceInfraCanvasNoticeProps };
