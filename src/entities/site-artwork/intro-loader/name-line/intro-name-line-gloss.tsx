import { cn } from "@shared/lib/utilities";
import { PlainText, Text } from "@shared/ui-toolkit/typography";

import type { FC, HTMLAttributes, Ref } from "react";


type IntroNameLineGlossProps = HTMLAttributes<HTMLSpanElement> & {
    labelRef?: Ref<HTMLElement>;
    slotWidth: number | null;
};

const IntroNameLineGloss: FC<IntroNameLineGlossProps> = ({
    labelRef,
    slotWidth,
    className,
    style,
    children,
    ...props
}) => {
    return (
        <PlainText
            style={{ ...style, width: slotWidth ?? "auto" }}
            className={cn(
                "absolute bottom-full left-0 inline-flex overflow-hidden",
                "mb-[calc(0.5rem-min(7.375rem,9vw)*0.2)] max-xs:mb-[calc(0.25rem-7vw*0.2)]",
                slotWidth === 0 ? "opacity-0" : "opacity-100",
                className
            )}
            {...props}
        >
            <Text
                ref={labelRef}
                family="mono"
                size="lg"
                tone="strong"
                className="tracking-[0.02em] whitespace-pre max-xs:text-sm"
            >
                {children}
            </Text>
        </PlainText>
    );
};

IntroNameLineGloss.displayName = "IntroNameLineGloss";

export { IntroNameLineGloss };
export type { IntroNameLineGlossProps };
