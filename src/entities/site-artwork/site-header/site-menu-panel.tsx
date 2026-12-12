import { cn } from "@shared/lib/utilities";
import { UnorderedList } from "@shared/lib/components";
import { PlainText, Text } from "@shared/ui-toolkit/typography";

import { SITE_SECTIONS } from "../model";

import type { SiteSection } from "../model";
import type { HTMLAttributes, ReactNode, Ref } from "react";


type SiteMenuPanelProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    ref?: Ref<HTMLDivElement>;
    isOpen: boolean;
    prompt: string;
    children: (section: SiteSection, index: number) => ReactNode;
};

function SiteMenuPanel({
    ref,
    isOpen,
    prompt,
    className,
    children,
    ...props
}: SiteMenuPanelProps) {
    return (
        <div
            ref={ref}
            hidden={!isOpen}
            className={cn(
                "fixed inset-x-0 top-header bottom-0 overflow-y-auto bg-background px-margin py-8",
                "border-t border-accent font-mono text-foreground",
                className
            )}
            {...props}
        >
            <Text as="p" tone="accent" size="md" className="m-0 [text-shadow:var(--text-shadow-soft)]">
                <PlainText aria-hidden="true">{"$ "}</PlainText>
                <PlainText>{prompt}</PlainText>
            </Text>
            <UnorderedList className="mt-5 flex flex-col gap-1 text-xl">
                {SITE_SECTIONS.map(children)}
            </UnorderedList>
        </div>
    );
}

export { SiteMenuPanel };
export type { SiteMenuPanelProps };
