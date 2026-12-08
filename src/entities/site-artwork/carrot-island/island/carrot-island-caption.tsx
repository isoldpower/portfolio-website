import { Text } from "@shared/ui-toolkit/typography";

import type { FC } from "react";


interface CarrotIslandCaptionProps {
    title: string;
}

const CarrotIslandCaption: FC<CarrotIslandCaptionProps> = ({ title }) => {
    return (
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
    );
};

CarrotIslandCaption.displayName = "CarrotIslandCaption";

export { CarrotIslandCaption };
export type { CarrotIslandCaptionProps };
