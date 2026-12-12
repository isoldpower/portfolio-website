import { Text } from "@shared/ui-toolkit/typography";

import type { FC } from "react";


interface CarrotIslandCaptionProps {
    title: string;
    hint?: string;
}

const CarrotIslandCaption: FC<CarrotIslandCaptionProps> = ({ title, hint }) => {
    return (
        <figcaption className="flex flex-col items-center gap-1">
            <Text
                aria-live="polite"
                family="mono"
                size="sm"
                weight="semibold"
                tone="accent"
                className="block text-center leading-4 [text-shadow:var(--text-shadow-soft)]"
            >
                {title}
            </Text>
            <Text
                aria-hidden={!hint}
                family="mono"
                size="xs"
                tone="subtle"
                className="block min-h-4 text-center leading-4"
            >
                {hint}
            </Text>
        </figcaption>
    );
};

CarrotIslandCaption.displayName = "CarrotIslandCaption";

export { CarrotIslandCaption };
export type { CarrotIslandCaptionProps };
